/**
 * BiteMap REST API & JWT Management Studio
 * Pertemuan 13 — CORS Configuration & Full-Stack REST API Integration
 */
(function (global) {
    'use strict';

    var STORAGE_TOKEN_KEY = 'bitemap_jwt_token';
    var STORAGE_USER_KEY = 'bitemap_jwt_user';
    var STORAGE_BASE_URL_KEY = 'bitemap_api_studio_base';

    function safeStorageGet(key) {
        try {
            return global.sessionStorage ? global.sessionStorage.getItem(key) : null;
        } catch (_err) {
            return null;
        }
    }

    function safeStorageSet(key, value) {
        try {
            if (!global.sessionStorage) {
                return;
            }
            if (value === null || value === undefined || value === '') {
                global.sessionStorage.removeItem(key);
            } else {
                global.sessionStorage.setItem(key, String(value));
            }
        } catch (_err) {
            // Abaikan error kuota/privasi storage
        }
    }

    function normalizeApiBase(rawUrl) {
        var value = String(rawUrl || '').trim();
        if (!value) {
            return '';
        }

        // Reject unsafe schemes immediately
        if (/^(javascript|data|vbscript):/i.test(value)) {
            return '';
        }

        // Convert configured restaurants endpoint to base /api root if needed
        value = value.replace(/\/restaurants\/?$/i, '');
        value = value.replace(/\/+$/, '');

        if (value.startsWith('//')) {
            return '';
        }

        if (value.startsWith('/')) {
            return value;
        }

        try {
            var parsed = new URL(value);
            if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
                return parsed.href.replace(/\/+$/, '');
            }
        } catch (_err) {
            return '';
        }

        return '';
    }

    function resolveDefaultApiBase() {
        var saved = normalizeApiBase(safeStorageGet(STORAGE_BASE_URL_KEY));
        if (saved) {
            return saved;
        }

        var cfg = global.BITEMAP_CONFIG || {};
        var configured = normalizeApiBase(
            global.BITEMAP_JWT_API_BASE ||
            cfg.jwtApiBase ||
            cfg.apiBase ||
            global.BITEMAP_API_BASE
        );
        if (configured) {
            return configured;
        }

        var loc = global.location || {};
        var port = String(loc.port || '');
        var hostname = loc.hostname || '';
        var protocol = loc.protocol || '';
        if ((!hostname || !protocol) && loc.origin && loc.origin !== 'null') {
            try {
                var parsedOrigin = new URL(loc.origin);
                hostname = hostname || parsedOrigin.hostname;
                protocol = protocol || parsedOrigin.protocol;
            } catch (_err) {
                // ignore malformed origin
            }
        }
        if ((port === '3000' || port === '5173' || port === '5500') && hostname) {
            return (protocol || 'http:') + '//' + hostname + '/backend/api';
        }

        return '/backend/api';
    }

    function resolvePageOrigin() {
        var loc = global.location || {};
        if (loc.origin && loc.origin !== 'null') {
            return String(loc.origin);
        }
        if (loc.protocol && loc.host) {
            return String(loc.protocol) + '//' + String(loc.host);
        }
        return '';
    }

    function resolveApiOriginUrl(apiBase) {
        var originFallback = resolvePageOrigin();
        var raw = String(apiBase || '/backend/api');
        try {
            if (/^https?:\/\//i.test(raw)) {
                return new URL(raw);
            }
            if (originFallback) {
                return new URL(raw, originFallback);
            }
            return { origin: '' };
        } catch (_err) {
            return { origin: originFallback || '' };
        }
    }

    function resolveBackendRoot(apiBase) {
        var normalized = normalizeApiBase(apiBase) || '/backend/api';
        return normalized.replace(/\/api$/i, '');
    }

    function resolveSafeImageUrl(item, apiBase) {
        if (!item || typeof item !== 'object') {
            return '';
        }

        var rawCandidate = item.image_url || item.cover_image || item.hero_image || item.image || '';
        var raw = String(rawCandidate || '').trim();
        if (!raw || /^(javascript|data|vbscript):/i.test(raw)) {
            return '';
        }

        if (/^https?:\/\//i.test(raw)) {
            return raw;
        }

        var backendRoot = resolveBackendRoot(apiBase);

        if (raw.startsWith('/')) {
            if (/^https?:\/\//i.test(backendRoot)) {
                try {
                    return new URL(raw, new URL(backendRoot).origin).href;
                } catch (_err) {
                    return raw;
                }
            }
            return raw;
        }

        if (raw.startsWith('restaurants/')) {
            var storageBase = backendRoot ? (backendRoot + '/storage/') : '/backend/storage/';
            return storageBase + raw;
        }

        if (raw.startsWith('../')) {
            return raw;
        }

        if (raw.startsWith('assets/')) {
            var pathname = (global.location && global.location.pathname) ? String(global.location.pathname) : '';
            return pathname.indexOf('/pages/') !== -1 ? ('../' + raw) : raw;
        }

        return '';
    }

    function formatFileSize(bytes) {
        var size = Number(bytes || 0);
        if (size < 1024) {
            return size + ' B';
        }
        if (size < 1024 * 1024) {
            return (size / 1024).toFixed(1) + ' KB';
        }
        return (size / (1024 * 1024)).toFixed(2) + ' MB';
    }

    function translateRoleLabel(role) {
        var key = String(role || '').toLowerCase();
        if (key === 'admin') {
            return 'Administrator';
        }
        if (key === 'staff') {
            return 'Staff Restoran';
        }
        if (key === 'customer') {
            return 'Pelanggan';
        }
        return 'Tamu';
    }

    function createApiClient(getState) {
        async function execute(path, options) {
            var state = getState();
            var opts = options || {};
            var method = String(opts.method || 'GET').toUpperCase();
            var base = normalizeApiBase(state.apiBase) || '/backend/api';
            var fullUrl = base + (path.startsWith('/') ? path : '/' + path);
            var targetUrl = resolveApiOriginUrl(fullUrl);
            var pageOrigin = resolvePageOrigin();
            var isCrossOrigin = targetUrl.origin !== pageOrigin;

            var headers = {
                Accept: 'application/json'
            };

            var token = opts.token !== undefined ? opts.token : state.token;
            if (token) {
                headers.Authorization = 'Bearer ' + token;
            }

            var fetchOptions = {
                method: method,
                headers: headers,
                credentials: 'omit'
            };

            if (opts.body instanceof FormData) {
                // Jangan pernah menetapkan Content-Type secara manual agar boundary multipart dibuat browser otomatis
                fetchOptions.body = opts.body;
            } else if (opts.body !== undefined && opts.body !== null) {
                headers['Content-Type'] = 'application/json';
                fetchOptions.body = JSON.stringify(opts.body);
            }

            var response;
            try {
                response = await global.fetch(fullUrl, fetchOptions);
            } catch (_networkErr) {
                return {
                    ok: false,
                    networkError: true,
                    status: 0,
                    statusText: 'Koneksi Diblokir / Jaringan Gagal',
                    code: 'NETWORK_OR_CORS_ERROR',
                    message: 'Permintaan diblokir kebijakan CORS browser atau server Laravel tidak terjangkau. Pastikan origin halaman ini terdaftar di CORS_ALLOWED_ORIGINS.',
                    data: null,
                    errors: null,
                    diagnostics: {
                        method: method,
                        endpoint: fullUrl,
                        isCrossOrigin: isCrossOrigin,
                        statusLabel: '0 (Gagal Jaringan / Diblokir CORS)',
                        acao: 'Tidak dapat dibaca (Permintaan diblokir browser)',
                        corsMeta: 'Periksa CORS_ALLOWED_ORIGINS & header preflight'
                    }
                };
            }

            var rawText = '';
            try {
                rawText = await response.text();
            } catch (_readErr) {
                rawText = '';
            }

            var parsed = null;
            if (rawText) {
                try {
                    parsed = JSON.parse(rawText);
                } catch (_jsonErr) {
                    parsed = null;
                }
            }

            var acaoHeader = response.headers ? response.headers.get('Access-Control-Allow-Origin') : null;
            var exposeHeader = response.headers ? response.headers.get('Access-Control-Expose-Headers') : null;
            var credsHeader = response.headers ? response.headers.get('Access-Control-Allow-Credentials') : null;

            var acaoLabel = acaoHeader
                ? acaoHeader
                : (isCrossOrigin ? '(Tidak Terekspos / Periksa Header Server)' : '(Same-Origin - Header Opsional)');

            var metaParts = [];
            if (exposeHeader) {
                metaParts.push('Expose: ' + exposeHeader);
            }
            if (credsHeader) {
                metaParts.push('Credentials: ' + credsHeader);
            }

            var diagnostics = {
                method: method,
                endpoint: fullUrl,
                isCrossOrigin: isCrossOrigin,
                statusLabel: response.status + (response.statusText ? ' ' + response.statusText : ''),
                acao: acaoLabel,
                corsMeta: metaParts.length > 0 ? metaParts.join(' | ') : (isCrossOrigin ? 'Header tambahan tidak terekspos' : 'Permintaan Same-Origin')
            };

            return {
                ok: response.ok,
                networkError: false,
                status: response.status,
                statusText: response.statusText || '',
                code: parsed && parsed.code ? String(parsed.code) : '',
                message: parsed && parsed.message ? String(parsed.message) : '',
                data: parsed,
                errors: parsed && parsed.errors ? parsed.errors : null,
                diagnostics: diagnostics
            };
        }

        return {
            execute: execute
        };
    }

    function initApiStudio() {
        var doc = global.document;
        if (!doc) {
            return null;
        }

        var root = doc.querySelector('[data-api-studio="section"]');
        if (!root) {
            return null;
        }

        var els = {
            banner: root.querySelector('[data-api-studio="banner"]'),
            authBadge: root.querySelector('[data-api-studio="auth-badge"]'),
            rolePill: root.querySelector('[data-api-studio="jwt-role-pill"]'),
            jwtForm: root.querySelector('[data-api-studio="jwt-login-form"]'),
            jwtEmail: root.querySelector('[data-api-studio="jwt-email"]'),
            jwtPassword: root.querySelector('[data-api-studio="jwt-password"]'),
            jwtSubmit: root.querySelector('[data-api-studio="jwt-submit"]'),
            jwtVerifyBtn: root.querySelector('[data-api-studio="jwt-verify-btn"]'),
            jwtLogoutBtn: root.querySelector('[data-api-studio="jwt-logout-btn"]'),
            jwtUserSummary: root.querySelector('[data-api-studio="jwt-user-summary"]'),
            jwtTokenPreview: root.querySelector('[data-api-studio="jwt-token-preview"]'),

            baseUrlInput: root.querySelector('[data-api-studio="base-url-input"]'),
            baseUrlApplyBtn: root.querySelector('[data-api-studio="base-url-apply"]'),
            presetButtons: root.querySelectorAll('[data-api-preset]'),
            diagOrigin: root.querySelector('[data-api-studio="diag-origin"]'),
            diagCrossOrigin: root.querySelector('[data-api-studio="diag-cross-origin"]'),
            diagEndpoint: root.querySelector('[data-api-studio="diag-endpoint"]'),
            diagStatus: root.querySelector('[data-api-studio="diag-status"]'),
            diagAcao: root.querySelector('[data-api-studio="diag-acao"]'),
            diagCorsMeta: root.querySelector('[data-api-studio="diag-cors-meta"]'),

            form: root.querySelector('[data-api-studio="restaurant-form"]'),
            formHeading: root.querySelector('[data-api-studio="form-heading"]'),
            formModeHint: root.querySelector('[data-api-studio="form-mode-hint"]'),
            formModeBadge: root.querySelector('[data-api-studio="form-mode-badge"]'),
            formErrorsBox: root.querySelector('[data-api-studio="form-errors"]'),
            formErrorsList: root.querySelector('[data-api-studio="form-errors-list"]'),
            editingSlugInput: root.querySelector('[data-api-studio="editing-slug"]'),
            fieldName: root.querySelector('[data-api-studio="field-name"]'),
            fieldSlug: root.querySelector('[data-api-studio="field-slug"]'),
            fieldCategory: root.querySelector('[data-api-studio="field-category"]'),
            fieldCuisine: root.querySelector('[data-api-studio="field-cuisine"]'),
            fieldPhone: root.querySelector('[data-api-studio="field-phone"]'),
            fieldLocation: root.querySelector('[data-api-studio="field-location"]'),
            fieldLatitude: root.querySelector('[data-api-studio="field-latitude"]'),
            fieldLongitude: root.querySelector('[data-api-studio="field-longitude"]'),
            fieldRating: root.querySelector('[data-api-studio="field-rating"]'),
            fieldDistance: root.querySelector('[data-api-studio="field-distance"]'),
            fieldWebsite: root.querySelector('[data-api-studio="field-website"]'),
            fieldDescription: root.querySelector('[data-api-studio="field-description"]'),
            fieldImage: root.querySelector('[data-api-studio="field-image"]'),
            fileInfo: root.querySelector('[data-api-studio="file-info"]'),
            currentImageBox: root.querySelector('[data-api-studio="current-image-box"]'),
            currentImageThumb: root.querySelector('[data-api-studio="current-image-thumb"]'),
            currentImageLabel: root.querySelector('[data-api-studio="current-image-label"]'),
            fieldReservation: root.querySelector('[data-api-studio="field-reservation"]'),
            formSubmitBtn: root.querySelector('[data-api-studio="form-submit-btn"]'),
            formResetBtn: root.querySelector('[data-api-studio="form-reset-btn"]'),

            refreshBtn: root.querySelector('[data-api-studio="refresh-btn"]'),
            searchInput: root.querySelector('[data-api-studio="search-input"]'),
            listCount: root.querySelector('[data-api-studio="list-count"]'),
            listContainer: root.querySelector('[data-api-studio="list-container"]')
        };

        var savedUserJson = safeStorageGet(STORAGE_USER_KEY);
        var initialUser = null;
        if (savedUserJson) {
            try {
                initialUser = JSON.parse(savedUserJson);
            } catch (_err) {
                initialUser = null;
            }
        }

        var state = {
            apiBase: resolveDefaultApiBase(),
            token: safeStorageGet(STORAGE_TOKEN_KEY) || '',
            user: initialUser,
            restaurants: [],
            searchQuery: '',
            confirmDeleteSlug: ''
        };

        var api = createApiClient(function () {
            return state;
        });

        function showBanner(type, message) {
            if (!els.banner) {
                return;
            }
            els.banner.classList.remove('hidden', 'border-terracotta', 'border-green', 'bg-terracotta/10', 'bg-cream', 'text-terracotta');
            els.banner.textContent = message;

            if (type === 'error') {
                els.banner.classList.add('border-terracotta', 'bg-terracotta/10', 'text-dark');
            } else if (type === 'success') {
                els.banner.classList.add('border-green', 'bg-cream', 'text-dark');
            } else {
                els.banner.classList.add('border-dark/15', 'bg-white', 'text-dark');
            }
        }

        function hideBanner() {
            if (!els.banner) {
                return;
            }
            els.banner.classList.add('hidden');
            els.banner.textContent = '';
        }

        function clearValidationErrors() {
            if (els.formErrorsBox) {
                els.formErrorsBox.classList.add('hidden');
            }
            if (els.formErrorsList) {
                while (els.formErrorsList.firstChild) {
                    els.formErrorsList.removeChild(els.formErrorsList.firstChild);
                }
            }
        }

        function renderValidationErrors(errorsObj) {
            if (!els.formErrorsBox || !els.formErrorsList) {
                return;
            }
            while (els.formErrorsList.firstChild) {
                els.formErrorsList.removeChild(els.formErrorsList.firstChild);
            }

            var messages = [];
            if (errorsObj && typeof errorsObj === 'object') {
                Object.keys(errorsObj).forEach(function (field) {
                    var val = errorsObj[field];
                    if (Array.isArray(val)) {
                        val.forEach(function (msg) {
                            messages.push(String(msg));
                        });
                    } else if (val) {
                        messages.push(String(val));
                    }
                });
            }

            if (messages.length === 0) {
                els.formErrorsBox.classList.add('hidden');
                return;
            }

            messages.forEach(function (msg) {
                var li = doc.createElement('li');
                li.textContent = msg;
                els.formErrorsList.appendChild(li);
            });

            els.formErrorsBox.classList.remove('hidden');
        }

        function renderDiagnostics(diag) {
            var pageOrigin = resolvePageOrigin();
            var targetUrl = resolveApiOriginUrl(state.apiBase);
            var isCrossOrigin = targetUrl.origin !== pageOrigin;

            if (els.diagOrigin) {
                els.diagOrigin.textContent = pageOrigin;
            }
            if (els.diagCrossOrigin) {
                els.diagCrossOrigin.textContent = isCrossOrigin ? 'Ya (Lintas Origin - CORS)' : 'Tidak (Same-Origin)';
            }

            if (!diag) {
                return;
            }

            if (els.diagEndpoint) {
                els.diagEndpoint.textContent = diag.method + ' ' + diag.endpoint;
            }
            if (els.diagStatus) {
                els.diagStatus.textContent = diag.statusLabel;
            }
            if (els.diagAcao) {
                els.diagAcao.textContent = diag.acao;
            }
            if (els.diagCorsMeta) {
                els.diagCorsMeta.textContent = diag.corsMeta;
            }
        }

        function renderAuthState() {
            var hasToken = Boolean(state.token);
            var user = state.user;

            if (els.authBadge) {
                els.authBadge.textContent = hasToken
                    ? 'JWT Bearer Aktif'
                    : 'Belum Masuk JWT';
            }

            if (els.rolePill) {
                els.rolePill.textContent = user && user.role
                    ? translateRoleLabel(user.role)
                    : 'Tamu';
            }

            if (els.jwtUserSummary) {
                if (hasToken && user) {
                    var summary = String(user.name || user.email || 'Operator') + ' (' + String(user.email || '') + ')';
                    if (user.restaurant_slug) {
                        summary += ' — Restoran: ' + String(user.restaurant_slug);
                    }
                    els.jwtUserSummary.textContent = summary;
                } else if (hasToken) {
                    els.jwtUserSummary.textContent = 'Token JWT tersimpan. Klik Verifikasi Token untuk memeriksa profil.';
                } else {
                    els.jwtUserSummary.textContent = 'Belum ada sesi Bearer aktif.';
                }
            }

            if (els.jwtTokenPreview) {
                if (hasToken && state.token.length > 14) {
                    els.jwtTokenPreview.textContent = 'Bearer: ' + state.token.slice(0, 10) + '...';
                } else {
                    els.jwtTokenPreview.textContent = 'Token: —';
                }
            }

            if (els.jwtVerifyBtn) {
                els.jwtVerifyBtn.disabled = !hasToken;
            }
            if (els.jwtLogoutBtn) {
                els.jwtLogoutBtn.disabled = !hasToken;
            }
        }

        function setJwtSession(token, user) {
            state.token = token || '';
            state.user = user || null;
            safeStorageSet(STORAGE_TOKEN_KEY, state.token);
            safeStorageSet(STORAGE_USER_KEY, state.user ? JSON.stringify(state.user) : '');
            renderAuthState();
        }

        function resetFormToCreateMode() {
            if (!els.form) {
                return;
            }
            els.form.reset();
            if (els.editingSlugInput) {
                els.editingSlugInput.value = '';
            }
            if (els.fieldReservation) {
                els.fieldReservation.checked = true;
            }
            if (els.fileInfo) {
                els.fileInfo.textContent = 'Belum ada file dipilih.';
            }
            if (els.currentImageBox) {
                els.currentImageBox.classList.add('hidden');
                els.currentImageBox.classList.remove('flex');
            }
            if (els.currentImageThumb) {
                els.currentImageThumb.removeAttribute('src');
            }
            if (els.formHeading) {
                els.formHeading.textContent = 'Tambah Restoran Baru';
            }
            if (els.formModeHint) {
                els.formModeHint.textContent = 'Mengirim multipart FormData via POST /api/restaurants tanpa mengatur Content-Type manual.';
            }
            if (els.formModeBadge) {
                els.formModeBadge.textContent = 'Mode POST';
            }
            if (els.formSubmitBtn) {
                els.formSubmitBtn.textContent = 'Simpan Restoran (POST)';
            }
            clearValidationErrors();
        }

        function populateFormForEdit(restaurant) {
            if (!restaurant || !els.form) {
                return;
            }
            clearValidationErrors();

            if (els.editingSlugInput) {
                els.editingSlugInput.value = restaurant.slug || restaurant.id || '';
            }
            if (els.fieldName) {
                els.fieldName.value = restaurant.name || '';
            }
            if (els.fieldSlug) {
                els.fieldSlug.value = restaurant.slug || restaurant.id || '';
            }
            if (els.fieldCategory) {
                els.fieldCategory.value = restaurant.category || '';
            }
            if (els.fieldCuisine) {
                els.fieldCuisine.value = restaurant.cuisine || '';
            }
            if (els.fieldPhone) {
                els.fieldPhone.value = restaurant.phone || '';
            }
            if (els.fieldLocation) {
                els.fieldLocation.value = restaurant.location || '';
            }
            if (els.fieldLatitude) {
                els.fieldLatitude.value = restaurant.latitude !== null && restaurant.latitude !== undefined ? String(restaurant.latitude) : '';
            }
            if (els.fieldLongitude) {
                els.fieldLongitude.value = restaurant.longitude !== null && restaurant.longitude !== undefined ? String(restaurant.longitude) : '';
            }
            if (els.fieldRating) {
                els.fieldRating.value = restaurant.rating !== null && restaurant.rating !== undefined ? String(restaurant.rating) : '';
            }
            if (els.fieldDistance) {
                els.fieldDistance.value = restaurant.distance !== null && restaurant.distance !== undefined ? String(restaurant.distance) : '';
            }
            if (els.fieldWebsite) {
                els.fieldWebsite.value = restaurant.website || '';
            }
            if (els.fieldDescription) {
                els.fieldDescription.value = restaurant.description || '';
            }
            if (els.fieldReservation) {
                els.fieldReservation.checked = Boolean(restaurant.reservation_enabled);
            }
            if (els.fieldImage) {
                els.fieldImage.value = '';
            }
            if (els.fileInfo) {
                els.fileInfo.textContent = 'Kosongkan jika tetap menggunakan foto saat ini.';
            }

            var previewUrl = resolveSafeImageUrl(restaurant, state.apiBase);
            if (els.currentImageBox && els.currentImageThumb && previewUrl) {
                els.currentImageThumb.setAttribute('src', previewUrl);
                if (els.currentImageLabel) {
                    els.currentImageLabel.textContent = restaurant.image
                        ? 'Foto unggahan: ' + String(restaurant.image)
                        : 'Menggunakan foto katalog saat ini';
                }
                els.currentImageBox.classList.remove('hidden');
                els.currentImageBox.classList.add('flex');
            } else if (els.currentImageBox) {
                els.currentImageBox.classList.add('hidden');
                els.currentImageBox.classList.remove('flex');
            }

            if (els.formHeading) {
                els.formHeading.textContent = 'Ubah Data Restoran';
            }
            if (els.formModeHint) {
                els.formModeHint.textContent = 'Mengirim POST FormData dengan field _method=PUT ke /api/restaurants/' + String(restaurant.slug || restaurant.id) + '.';
            }
            if (els.formModeBadge) {
                els.formModeBadge.textContent = 'Mode PUT (_method=PUT)';
            }
            if (els.formSubmitBtn) {
                els.formSubmitBtn.textContent = 'Perbarui Restoran (PUT)';
            }

            showBanner('info', 'Formulir diisi untuk mengubah "' + String(restaurant.name || restaurant.slug) + '".');
            if (els.fieldName && typeof els.fieldName.focus === 'function') {
                els.fieldName.focus();
            }
        }

        function buildRestaurantCard(restaurant) {
            var slug = String(restaurant.slug || restaurant.id || '');
            var card = doc.createElement('div');
            card.className = 'p-3.5 rounded-xl border border-dark/15 bg-cream/40 flex flex-col sm:flex-row gap-3.5 items-start justify-between';
            card.setAttribute('data-api-restaurant-slug', slug);

            var left = doc.createElement('div');
            left.className = 'flex gap-3 items-start min-w-0 flex-1';

            var imgUrl = resolveSafeImageUrl(restaurant, state.apiBase);
            if (imgUrl) {
                var img = doc.createElement('img');
                img.src = imgUrl;
                img.alt = 'Foto ' + String(restaurant.name || slug);
                img.className = 'w-16 h-16 rounded-xl object-cover border border-dark/10 shrink-0 bg-white';
                if (restaurant.image && restaurant.hero_image) {
                    var fallbackHero = resolveSafeImageUrl({ hero_image: restaurant.hero_image }, state.apiBase);
                    if (fallbackHero && fallbackHero !== imgUrl) {
                        img.onerror = function () {
                            img.onerror = null;
                            img.src = fallbackHero;
                        };
                    }
                }
                left.appendChild(img);
            } else {
                var placeholder = doc.createElement('div');
                placeholder.className = 'w-16 h-16 rounded-xl border border-dark/10 bg-cream flex items-center justify-center text-[11px] font-semibold text-dark/50 shrink-0';
                placeholder.textContent = 'Tanpa Foto';
                left.appendChild(placeholder);
            }

            var info = doc.createElement('div');
            info.className = 'min-w-0 flex-1 flex flex-col gap-1';

            var titleRow = doc.createElement('div');
            titleRow.className = 'flex flex-wrap items-center gap-2';

            var title = doc.createElement('h4');
            title.className = 'text-sm font-bold text-dark m-0 break-words';
            title.textContent = String(restaurant.name || 'Tanpa Nama');
            titleRow.appendChild(title);

            var slugBadge = doc.createElement('span');
            slugBadge.className = 'text-[11px] font-mono px-2 py-0.5 rounded-md bg-white border border-dark/10 text-dark/70';
            slugBadge.textContent = slug;
            titleRow.appendChild(slugBadge);

            info.appendChild(titleRow);

            var meta = doc.createElement('p');
            meta.className = 'text-xs text-dark/75 m-0';
            var ratingText = restaurant.rating ? ' • Rating ' + String(restaurant.rating) : '';
            meta.textContent = String(restaurant.category || 'Umum') + (restaurant.cuisine ? ' (' + String(restaurant.cuisine) + ')' : '') + ratingText;
            info.appendChild(meta);

            var addr = doc.createElement('p');
            addr.className = 'text-xs text-dark/65 m-0 break-words';
            addr.textContent = String(restaurant.location || '-');
            info.appendChild(addr);

            var statusTag = doc.createElement('span');
            statusTag.className = 'text-[11px] font-medium ' + (restaurant.reservation_enabled ? 'text-green' : 'text-dark/55');
            statusTag.textContent = restaurant.reservation_enabled ? 'Reservasi Aktif' : 'Reservasi Nonaktif';
            info.appendChild(statusTag);

            left.appendChild(info);
            card.appendChild(left);

            var actions = doc.createElement('div');
            actions.className = 'flex flex-wrap gap-2 shrink-0 self-end sm:self-center';

            if (state.confirmDeleteSlug === slug) {
                var confirmBtn = doc.createElement('button');
                confirmBtn.type = 'button';
                confirmBtn.className = 'btn btn-primary py-1.5 px-3 text-xs';
                confirmBtn.textContent = 'Konfirmasi Hapus';
                confirmBtn.setAttribute('data-api-action', 'confirm-delete');
                confirmBtn.addEventListener('click', function () {
                    return handleDeleteRestaurant(slug, restaurant.name || slug);
                });

                var cancelBtn = doc.createElement('button');
                cancelBtn.type = 'button';
                cancelBtn.className = 'btn btn-outline py-1.5 px-3 text-xs';
                cancelBtn.textContent = 'Batal';
                cancelBtn.addEventListener('click', function () {
                    state.confirmDeleteSlug = '';
                    renderRestaurantList();
                });

                actions.appendChild(confirmBtn);
                actions.appendChild(cancelBtn);
            } else {
                var editBtn = doc.createElement('button');
                editBtn.type = 'button';
                editBtn.className = 'btn btn-outline py-1.5 px-3 text-xs';
                editBtn.textContent = 'Ubah';
                editBtn.setAttribute('data-api-action', 'edit');
                editBtn.addEventListener('click', function () {
                    populateFormForEdit(restaurant);
                });

                var deleteBtn = doc.createElement('button');
                deleteBtn.type = 'button';
                deleteBtn.className = 'btn btn-outline py-1.5 px-3 text-xs text-terracotta border-terracotta/40';
                deleteBtn.textContent = 'Hapus';
                deleteBtn.setAttribute('data-api-action', 'delete');
                deleteBtn.addEventListener('click', function () {
                    state.confirmDeleteSlug = slug;
                    renderRestaurantList();
                });

                actions.appendChild(editBtn);
                actions.appendChild(deleteBtn);
            }

            card.appendChild(actions);
            return card;
        }

        function renderRestaurantList() {
            if (!els.listContainer) {
                return;
            }
            while (els.listContainer.firstChild) {
                els.listContainer.removeChild(els.listContainer.firstChild);
            }

            var query = String(state.searchQuery || '').trim().toLowerCase();
            var filtered = state.restaurants.filter(function (item) {
                if (!query) {
                    return true;
                }
                var haystack = [
                    item.name,
                    item.slug,
                    item.category,
                    item.cuisine,
                    item.location
                ].join(' ').toLowerCase();
                return haystack.indexOf(query) !== -1;
            });

            if (els.listCount) {
                els.listCount.textContent = String(filtered.length);
            }

            if (filtered.length === 0) {
                var emptyMsg = doc.createElement('p');
                emptyMsg.className = 'text-sm text-dark/65 m-0 p-4 rounded-xl bg-cream/60 border border-dark/10';
                emptyMsg.textContent = query
                    ? 'Tidak ada restoran yang cocok dengan pencarian "' + state.searchQuery + '".'
                    : 'Belum ada data restoran pada server API.';
                els.listContainer.appendChild(emptyMsg);
                return;
            }

            filtered.forEach(function (restaurant) {
                els.listContainer.appendChild(buildRestaurantCard(restaurant));
            });
        }

        function mapApiErrorMessage(res, fallback) {
            if (res.networkError) {
                return res.message;
            }
            if (res.status === 401) {
                if (res.code === 'INVALID_CREDENTIALS') {
                    return 'Email atau kata sandi tidak sesuai.';
                }
                return 'Token JWT belum tersedia, tidak valid, atau kedaluwarsa (HTTP 401). Silakan masuk kembali di panel Autentikasi JWT.';
            }
            if (res.status === 403) {
                return 'Akses ditolak (HTTP 403): Akun JWT Anda tidak memiliki otorisasi untuk mengubah atau menghapus restoran ini.';
            }
            if (res.status === 404) {
                return 'Data restoran tidak ditemukan di server (HTTP 404).';
            }
            if (res.status === 422) {
                return 'Validasi data gagal (HTTP 422). Silakan periksa rincian kesalahan pada formulir.';
            }
            if (res.status === 429) {
                return 'Terlalu banyak permintaan ke server (HTTP 429). Coba lagi beberapa saat lagi.';
            }
            if (res.status >= 500) {
                return 'Terjadi gangguan internal server backend (HTTP ' + String(res.status) + ').';
            }
            return res.message || fallback || 'Terjadi kesalahan saat menghubungi API.';
        }

        async function fetchRestaurantsList() {
            if (els.refreshBtn) {
                els.refreshBtn.disabled = true;
            }

            var res = await api.execute('/restaurants', { method: 'GET', token: '' });
            renderDiagnostics(res.diagnostics);

            if (els.refreshBtn) {
                els.refreshBtn.disabled = false;
            }

            if (!res.ok) {
                showBanner('error', mapApiErrorMessage(res, 'Gagal memuat daftar restoran dari REST API.'));
                return res;
            }

            var rows = (res.data && Array.isArray(res.data.data)) ? res.data.data : [];
            state.restaurants = rows;
            state.confirmDeleteSlug = '';
            renderRestaurantList();
            return res;
        }

        async function handleJwtLoginSubmit(event) {
            event.preventDefault();
            hideBanner();

            var email = els.jwtEmail ? String(els.jwtEmail.value || '').trim() : '';
            var password = els.jwtPassword ? String(els.jwtPassword.value || '') : '';

            // Segera hapus input kata sandi demi kebersihan kredensial
            if (els.jwtPassword) {
                els.jwtPassword.value = '';
            }

            if (!email || !password) {
                showBanner('error', 'Email dan kata sandi wajib diisi untuk login JWT.');
                return;
            }

            if (els.jwtSubmit) {
                els.jwtSubmit.disabled = true;
            }

            var res = await api.execute('/jwt/login', {
                method: 'POST',
                token: '',
                body: { email: email, password: password }
            });
            renderDiagnostics(res.diagnostics);

            if (els.jwtSubmit) {
                els.jwtSubmit.disabled = false;
            }

            if (!res.ok || !res.data || !res.data.access_token) {
                showBanner('error', mapApiErrorMessage(res, 'Gagal masuk dengan JWT.'));
                return;
            }

            setJwtSession(res.data.access_token, res.data.user || null);
            showBanner('success', 'Berhasil masuk dengan JWT sebagai ' + String((res.data.user && res.data.user.name) || email) + '.');
        }

        async function handleJwtVerifyClick() {
            hideBanner();
            if (!state.token) {
                showBanner('error', 'Belum ada token JWT. Silakan login terlebih dahulu.');
                return;
            }

            var res = await api.execute('/jwt/me', { method: 'GET' });
            renderDiagnostics(res.diagnostics);

            if (!res.ok) {
                if (res.status === 401) {
                    setJwtSession('', null);
                }
                showBanner('error', mapApiErrorMessage(res, 'Gagal memverifikasi token JWT.'));
                return;
            }

            if (res.data && res.data.user) {
                setJwtSession(state.token, res.data.user);
            }
            showBanner('success', 'Token JWT valid! Terverifikasi di server sebagai ' + String((res.data && res.data.user && res.data.user.email) || 'operator') + '.');
        }

        function handleJwtLogoutClick() {
            setJwtSession('', null);
            showBanner('info', 'Token JWT telah dihapus dari sesi browser.');
        }

        function buildRestaurantFormData() {
            var formData = new FormData();
            var editingSlug = els.editingSlugInput ? String(els.editingSlugInput.value || '').trim() : '';

            var fieldPairs = [
                ['name', els.fieldName],
                ['slug', els.fieldSlug],
                ['category', els.fieldCategory],
                ['cuisine', els.fieldCuisine],
                ['phone', els.fieldPhone],
                ['location', els.fieldLocation],
                ['latitude', els.fieldLatitude],
                ['longitude', els.fieldLongitude],
                ['rating', els.fieldRating],
                ['distance', els.fieldDistance],
                ['website', els.fieldWebsite],
                ['description', els.fieldDescription]
            ];

            fieldPairs.forEach(function (pair) {
                var key = pair[0];
                var inputEl = pair[1];
                if (!inputEl) {
                    return;
                }
                var val = String(inputEl.value || '').trim();
                if (key === 'slug' && val === '' && !editingSlug) {
                    return;
                }
                formData.append(key, val);
            });

            var reservationEnabled = els.fieldReservation ? Boolean(els.fieldReservation.checked) : false;
            formData.append('reservation_enabled', reservationEnabled ? 'true' : 'false');

            if (els.fieldImage && els.fieldImage.files && els.fieldImage.files[0]) {
                formData.append('image', els.fieldImage.files[0]);
            }

            if (editingSlug) {
                formData.append('_method', 'PUT');
            }

            return {
                editingSlug: editingSlug,
                formData: formData
            };
        }

        async function handleRestaurantFormSubmit(event) {
            event.preventDefault();
            hideBanner();
            clearValidationErrors();

            if (!state.token) {
                showBanner('error', 'Harap login terlebih dahulu di panel Autentikasi JWT untuk menyimpan atau mengubah restoran.');
                return;
            }

            var built = buildRestaurantFormData();
            var path = built.editingSlug
                ? '/restaurants/' + encodeURIComponent(built.editingSlug)
                : '/restaurants';

            if (els.formSubmitBtn) {
                els.formSubmitBtn.disabled = true;
            }

            var res = await api.execute(path, {
                method: 'POST',
                body: built.formData
            });
            renderDiagnostics(res.diagnostics);

            if (els.formSubmitBtn) {
                els.formSubmitBtn.disabled = false;
            }

            if (!res.ok) {
                if (res.status === 422 && res.errors) {
                    renderValidationErrors(res.errors);
                }
                showBanner('error', mapApiErrorMessage(res, 'Gagal menyimpan data restoran ke server.'));
                return;
            }

            var savedName = (res.data && res.data.data && res.data.data.name)
                ? String(res.data.data.name)
                : (els.fieldName ? String(els.fieldName.value) : 'Restoran');

            resetFormToCreateMode();
            await fetchRestaurantsList();
            showBanner(
                'success',
                built.editingSlug
                    ? 'Restoran "' + savedName + '" berhasil diperbarui (POST + _method=PUT + FormData).'
                    : 'Restoran baru "' + savedName + '" berhasil dibuat melalui POST FormData!'
            );
        }

        async function handleDeleteRestaurant(slug, name) {
            hideBanner();
            if (!state.token) {
                showBanner('error', 'Harap login dengan JWT Bearer (Admin) sebelum menghapus restoran.');
                state.confirmDeleteSlug = '';
                renderRestaurantList();
                return;
            }

            var res = await api.execute('/restaurants/' + encodeURIComponent(slug), {
                method: 'DELETE'
            });
            renderDiagnostics(res.diagnostics);

            state.confirmDeleteSlug = '';

            if (!res.ok) {
                renderRestaurantList();
                showBanner('error', mapApiErrorMessage(res, 'Gagal menghapus restoran "' + String(name) + '".'));
                return;
            }

            if (els.editingSlugInput && els.editingSlugInput.value === slug) {
                resetFormToCreateMode();
            }

            await fetchRestaurantsList();
            showBanner('success', 'Restoran "' + String(name) + '" berhasil dihapus beserta file gambarnya.');
        }

        function applyBaseUrl(rawUrl) {
            var normalized = normalizeApiBase(rawUrl);
            if (!normalized) {
                showBanner('error', 'URL target API tidak valid. Gunakan awalan / atau http(s)://.');
                return false;
            }
            state.apiBase = normalized;
            safeStorageSet(STORAGE_BASE_URL_KEY, normalized);
            if (els.baseUrlInput) {
                els.baseUrlInput.value = normalized;
            }
            renderDiagnostics(null);
            showBanner('info', 'Target REST API diubah ke "' + normalized + '". Memuat ulang katalog...');
            return fetchRestaurantsList();
        }

        if (els.baseUrlInput) {
            els.baseUrlInput.value = state.apiBase;
        }
        if (els.baseUrlApplyBtn && els.baseUrlInput) {
            els.baseUrlApplyBtn.addEventListener('click', function () {
                return applyBaseUrl(els.baseUrlInput.value);
            });
        }
        if (els.presetButtons && els.presetButtons.length) {
            Array.prototype.forEach.call(els.presetButtons, function (btn) {
                btn.addEventListener('click', function () {
                    var preset = btn.getAttribute('data-api-preset') || '';
                    if (preset === 'current-origin') {
                        preset = resolvePageOrigin().replace(/\/+$/, '') + '/backend/api';
                    }
                    return applyBaseUrl(preset);
                });
            });
        }

        if (els.jwtForm) {
            els.jwtForm.addEventListener('submit', handleJwtLoginSubmit);
        }
        if (els.jwtVerifyBtn) {
            els.jwtVerifyBtn.addEventListener('click', handleJwtVerifyClick);
        }
        if (els.jwtLogoutBtn) {
            els.jwtLogoutBtn.addEventListener('click', handleJwtLogoutClick);
        }

        if (els.fieldImage && els.fileInfo) {
            els.fieldImage.addEventListener('change', function () {
                var file = els.fieldImage.files && els.fieldImage.files[0];
                if (!file) {
                    els.fileInfo.textContent = 'Belum ada file dipilih.';
                    return;
                }
                var summary = 'Dipilih: ' + String(file.name) + ' (' + formatFileSize(file.size) + ')';
                if (file.size > 2 * 1024 * 1024) {
                    summary += ' — melebihi batas 2 MB, server akan menolak dengan error 422.';
                }
                els.fileInfo.textContent = summary;
            });
        }

        if (els.form) {
            els.form.addEventListener('submit', handleRestaurantFormSubmit);
        }
        if (els.formResetBtn) {
            els.formResetBtn.addEventListener('click', function () {
                resetFormToCreateMode();
                showBanner('info', 'Formulir dikembalikan ke mode Tambah Restoran Baru.');
            });
        }

        if (els.refreshBtn) {
            els.refreshBtn.addEventListener('click', function () {
                hideBanner();
                return fetchRestaurantsList();
            });
        }
        if (els.searchInput) {
            els.searchInput.addEventListener('input', function () {
                state.searchQuery = String(els.searchInput.value || '');
                renderRestaurantList();
            });
        }

        renderAuthState();
        renderDiagnostics(null);
        fetchRestaurantsList();

        return {
            getState: function () { return state; },
            applyBaseUrl: applyBaseUrl,
            fetchRestaurantsList: fetchRestaurantsList,
            buildRestaurantFormData: buildRestaurantFormData,
            resetFormToCreateMode: resetFormToCreateMode,
            populateFormForEdit: populateFormForEdit,
            resolveSafeImageUrl: resolveSafeImageUrl
        };
    }

    if (global.document) {
        if (global.document.readyState === 'loading') {
            global.document.addEventListener('DOMContentLoaded', initApiStudio);
        } else {
            initApiStudio();
        }
    }

    global.BiteMapApiStudio = {
        init: initApiStudio,
        normalizeApiBase: normalizeApiBase,
        resolveSafeImageUrl: resolveSafeImageUrl
    };
})(typeof window !== 'undefined' ? window : globalThis);
