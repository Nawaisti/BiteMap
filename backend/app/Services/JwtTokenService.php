<?php

namespace App\Services;

use App\Exceptions\JwtAuthenticationException;
use App\Models\User;
use Carbon\Carbon;
use Firebase\JWT\BeforeValidException;
use Firebase\JWT\ExpiredException;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Firebase\JWT\SignatureInvalidException;
use stdClass;
use Throwable;

class JwtTokenService
{
    private const ALLOWED_ALGORITHMS = ['HS256', 'HS384', 'HS512'];
    private const MIN_SECRET_LENGTH = 32;
    private const MAX_TOKEN_LENGTH = 4096;

    /**
     * Issues a signed stateless JWT access token for an authenticated User.
     *
     * @return array{access_token: string, token_type: string, expires_in: int}
     */
    public function issueForUser(User $user, ?int $ttlSeconds = null): array
    {
        $secret = $this->resolveSigningSecret();
        $algo = $this->resolveAlgorithm();
        $ttl = $ttlSeconds !== null && $ttlSeconds > 0
            ? $ttlSeconds
            : $this->resolveTtlSeconds();

        $issuedAt = Carbon::now()->getTimestamp();

        $payload = [
            'iss' => $this->resolveIssuer(),
            'sub' => (string) $user->id,
            'iat' => $issuedAt,
            'nbf' => $issuedAt,
            'exp' => $issuedAt + $ttl,
            'jti' => bin2hex(random_bytes(16)),
        ];

        return [
            'access_token' => JWT::encode($payload, $secret, $algo),
            'token_type' => 'bearer',
            'expires_in' => $ttl,
        ];
    }

    /**
     * Verifies cryptographic signature, algorithm, expiration, issuer, and required claims.
     *
     * @return array{user_id: int, claims: array{iss: string, sub: string, iat: int, exp: int, jti: ?string}}
     */
    public function decodeAndValidate(string $jwt): array
    {
        $cleanToken = trim($jwt);
        if ($cleanToken === '' || strlen($cleanToken) > self::MAX_TOKEN_LENGTH) {
            throw JwtAuthenticationException::invalidToken();
        }

        $secret = $this->resolveSigningSecret();
        $algo = $this->resolveAlgorithm();
        $expectedIssuer = $this->resolveIssuer();

        $previousTimestamp = JWT::$timestamp;
        $previousLeeway = JWT::$leeway;
        JWT::$timestamp = Carbon::now()->getTimestamp();
        JWT::$leeway = max(0, (int) config('bitemap.jwt.leeway_seconds', 0));

        try {
            $headers = new stdClass();
            $decoded = JWT::decode($cleanToken, new Key($secret, $algo), $headers);
        } catch (ExpiredException $e) {
            throw JwtAuthenticationException::expiredToken($e);
        } catch (SignatureInvalidException|BeforeValidException|Throwable $e) {
            throw JwtAuthenticationException::invalidToken($e);
        } finally {
            JWT::$timestamp = $previousTimestamp;
            JWT::$leeway = $previousLeeway;
        }

        if (isset($headers->typ) && strtoupper((string) $headers->typ) !== 'JWT') {
            throw JwtAuthenticationException::invalidToken();
        }

        if (! isset($decoded->iss) || ! hash_equals($expectedIssuer, (string) $decoded->iss)) {
            throw JwtAuthenticationException::invalidToken();
        }

        if (! isset($decoded->iat, $decoded->exp) || ! is_numeric($decoded->iat) || ! is_numeric($decoded->exp)) {
            throw JwtAuthenticationException::invalidToken();
        }

        $subject = isset($decoded->sub) ? (string) $decoded->sub : '';
        if ($subject === '' || ! ctype_digit($subject) || (int) $subject <= 0) {
            throw JwtAuthenticationException::invalidToken();
        }

        return [
            'user_id' => (int) $subject,
            'claims' => [
                'iss' => (string) $decoded->iss,
                'sub' => $subject,
                'iat' => (int) $decoded->iat,
                'exp' => (int) $decoded->exp,
                'jti' => isset($decoded->jti) && is_string($decoded->jti) ? $decoded->jti : null,
            ],
        ];
    }

    private function resolveSigningSecret(): string
    {
        $rawSecret = config('bitemap.jwt.secret');
        if (! is_string($rawSecret)) {
            throw JwtAuthenticationException::notConfigured();
        }

        $secret = trim($rawSecret);
        if ($secret === '' || strlen($secret) < self::MIN_SECRET_LENGTH) {
            throw JwtAuthenticationException::notConfigured();
        }

        return $secret;
    }

    private function resolveAlgorithm(): string
    {
        $algo = strtoupper(trim((string) config('bitemap.jwt.algo', 'HS256')));
        if (! in_array($algo, self::ALLOWED_ALGORITHMS, true)) {
            throw JwtAuthenticationException::notConfigured();
        }

        return $algo;
    }

    private function resolveTtlSeconds(): int
    {
        $ttl = (int) config('bitemap.jwt.ttl_seconds', 3600);

        return $ttl > 0 ? $ttl : 3600;
    }

    private function resolveIssuer(): string
    {
        $issuer = config('bitemap.jwt.issuer');
        if (is_string($issuer) && trim($issuer) !== '') {
            return trim($issuer);
        }

        $appUrl = config('app.url');
        if (is_string($appUrl) && trim($appUrl) !== '') {
            return trim($appUrl);
        }

        $schemeHost = request()?->getSchemeAndHttpHost();
        if (is_string($schemeHost) && trim($schemeHost) !== '') {
            return trim($schemeHost);
        }

        return (string) config('app.name', 'BiteMap');
    }
}
