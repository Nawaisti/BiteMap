<?php

namespace App\Exceptions;

use RuntimeException;
use Throwable;

class JwtAuthenticationException extends RuntimeException
{
    public function __construct(
        private readonly string $errorCode,
        string $message,
        private readonly int $httpStatus = 401,
        ?Throwable $previous = null
    ) {
        parent::__construct($message, 0, $previous);
    }

    public static function missingToken(): self
    {
        return new self('UNAUTHENTICATED', 'Unauthenticated.', 401);
    }

    public static function expiredToken(?Throwable $previous = null): self
    {
        return new self('TOKEN_EXPIRED', 'Token has expired.', 401, $previous);
    }

    public static function invalidToken(?Throwable $previous = null): self
    {
        return new self('INVALID_TOKEN', 'Token is invalid.', 401, $previous);
    }

    public static function notConfigured(): self
    {
        return new self(
            'JWT_NOT_CONFIGURED',
            'JWT authentication is not configured on this server.',
            503
        );
    }

    public function getErrorCode(): string
    {
        return $this->errorCode;
    }

    public function getHttpStatus(): int
    {
        return $this->httpStatus;
    }
}
