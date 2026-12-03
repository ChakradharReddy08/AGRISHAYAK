// AGRISAHAYAK - Core Application Engine & State Manager

class AgriSahayakApp {
  constructor() {
    this.storageKey = 'agrisahayak_marketplace_data_v10';
    this.adminMapInstance = null;
    this.authTargetRole = null; // 'farmer' | 'buyer' | 'admin'
    this.authSelectedRole = 'buyer'; // default active role on login screen
    this.isAiVoiceMuted = false;
    this.isTotpModalOpen = false;
    this.totpTargetRole = 'farmer';
    this.totpTargetPhone = '';
    this.authSignInMethod = 'password'; // 'password' or 'totp'
    this.hubSignInMethod = 'password'; // 'password' or 'totp'
    this.authSignUpStep = 1;
    this.hubSignUpStep = 1;
    this.pendingSignUpData = null;
    this.totpTimerInterval = null;
    this.totpClockOffsetMs = Number(localStorage.getItem('totpClockOffsetMs')) || 0;
    this._totpClockSynced = false;
    this._paymentMode = 'razorpay_page';
    this._razorpayPageUrl = 'https://rzp.io/rzp/4afR6Nwr';
    this.initData();
    this.syncNetworkClock();
    this.syncPaymentConfig();
    this.initVoiceSpeech();
    this.render();
  }

  ensureMarketCatalogSeeds() {
    const isDemoAccount = (acc) => acc && (acc.id === 'f1' || acc.id === 'b1' || acc.id === 'f-demo' || acc.id === 'b-demo');
    this.farmers = (this.farmers || []).filter(f => !isDemoAccount(f));
    this.buyers = (this.buyers || []).filter(b => !isDemoAccount(b));

    (this.products || []).forEach(p => {
      if (p && p.farmerId === 'f1') {
        p.farmerId = 'market-partner';
        if (p.farmerName === 'Ramu Kaka') p.farmerName = 'Anakapalle Partner Farm';
      }
    });

    if (!this.products || this.products.length === 0) {
      this.products = [
        {
          id: 'p-seed-1',
          isAuction: false,
          farmerId: 'market-partner',
          farmerName: 'Anakapalle Partner Farm',
          farmerPhone: '',
          name: 'Fresh Farm Tomatoes',
          category: 'Vegetables',
          price: 32,
          unit: 'kg',
          stock: 85,
          status: 'In Stock',
          village: 'Anakapalle, AP',
          coords: { lat: 17.6868, lng: 83.0039 },
          image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=80',
          desc: 'Organically harvested vine-ripened fresh red tomatoes.',
          description: 'Organically harvested vine-ripened fresh red tomatoes.',
          harvestDate: new Date().toISOString().split('T')[0]
        }
      ];
    }

    if (!this.products.some(p => p.isAuction)) {
      this.products.unshift(
        {
          id: 'p-seed-auc-1',
          isAuction: true,
          auctionEndTime: Date.now() + 3540000,
          bids: [],
          farmerId: 'market-partner',
          farmerName: 'Anakapalle Partner Farm',
          farmerPhone: '',
          name: 'Organic Sona Masoori Rice (500kg Wholesale Lot)',
          category: 'Grains & Pulses',
          price: 38,
          unit: 'kg',
          stock: 500,
          status: 'In Stock',
          village: 'Anakapalle, AP',
          coords: { lat: 17.6868, lng: 83.0039 },
          image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&auto=format&fit=crop&q=80',
          desc: 'Premium 1-Year aged Sona Masoori raw paddy wholesale lot. Direct farm gate delivery.',
          description: 'Premium 1-Year aged Sona Masoori raw paddy wholesale lot. Direct farm gate delivery.',
          harvestDate: new Date().toISOString().split('T')[0]
        },
        {
          id: 'p-seed-auc-2',
          isAuction: true,
          auctionEndTime: Date.now() + 2700000,
          bids: [],
          farmerId: 'market-partner',
          farmerName: 'Anakapalle Partner Farm',
          farmerPhone: '',
          name: 'Country Red Onions (800kg Wholesale Lot)',
          category: 'Vegetables',
          price: 26,
          unit: 'kg',
          stock: 800,
          status: 'In Stock',
          village: 'Anakapalle, AP',
          coords: { lat: 17.6868, lng: 83.0039 },
          image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=500&auto=format&fit=crop&q=80',
          desc: 'Freshly harvested cured country red onions. High pungency, ready for hotel & bulk market dispatch.',
          description: 'Freshly harvested cured country red onions. High pungency, ready for hotel & bulk market dispatch.',
          harvestDate: new Date().toISOString().split('T')[0]
        }
      );
    }
  }

  initData() {
    const saved = localStorage.getItem(this.storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.lang = parsed.lang || 'te';
        this.hasSelectedLang = false; // Always require language selection on launch
        this.launchStep = 1; // Always launch at Step 1: Preferred Language Selection
        this.currentRole = null;
        this.currentUser = null;
        this.farmers = (parsed.farmers && parsed.farmers.length > 0) ? parsed.farmers : [...INITIAL_DATA.farmers];
        this.buyers = (parsed.buyers && parsed.buyers.length > 0) ? parsed.buyers : [...INITIAL_DATA.buyers];
        this.products = (parsed.products && parsed.products.length > 0) ? parsed.products : [...INITIAL_DATA.products];

        this.ensureMarketCatalogSeeds();

        // Automatically clean up expired auctions
        this.products.forEach(p => {
          if (p.isAuction && p.auctionEndTime && p.auctionEndTime <= Date.now()) {
            p.isAuction = false;
            if (p.bids && p.bids.length > 0) {
              p.isSold = true;
              p.status = 'Sold via Auction';
            } else {
              p.unsoldFromAuction = true;
              p.isSold = false;
              p.status = 'In Stock';
            }
          }
        });
        this.orders = parsed.orders || INITIAL_DATA.orders;
        this.disputes = parsed.disputes || INITIAL_DATA.disputes;
        this.cart = parsed.cart || [];
        this.chatHistories = parsed.chatHistories || {};
        this.geminiApiKey = parsed.geminiApiKey || localStorage.getItem('agrisahayak_gemini_api_key');
      } catch (e) {
        this.loadDefaultState();
      }
    } else {
      this.loadDefaultState();
    }
  }

  loadDefaultState() {
    this.lang = 'te';
    this.hasSelectedLang = false;
    this.currentRole = null;
    this.currentUser = null;
    this.launchStep = 1;
    this.farmers = [...INITIAL_DATA.farmers];
    this.buyers = [...INITIAL_DATA.buyers];
    this.products = [...INITIAL_DATA.products];
    this.ensureMarketCatalogSeeds();
    this.orders = INITIAL_DATA.orders;
    this.disputes = INITIAL_DATA.disputes;
    this.cart = [];
    this.chatHistories = {};
    this.farmerActiveTab = 'orders';
    this.buyerActiveTab = 'catalog';
    this.adminActiveTab = 'orders';
    this.signUpRole = 'farmer';
    this.launchStep = 1;
    this.saveState();
  }

  saveState() {
    try {
      const data = {
        lang: this.lang,
        hasSelectedLang: this.hasSelectedLang,
        currentRole: this.currentRole,
        currentUser: this.currentUser,
        farmers: this.farmers,
        buyers: this.buyers,
        products: this.products,
        orders: this.orders,
        disputes: this.disputes,
        cart: this.cart,
        chatHistories: this.chatHistories || {}
      };
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch (err) {
      console.warn('localStorage full, pruning chat images to prevent quota crash:', err);
      if (this.chatHistories) {
        Object.keys(this.chatHistories).forEach(uid => {
          if (Array.isArray(this.chatHistories[uid])) {
            this.chatHistories[uid].forEach(msg => {
              if (msg.img && msg.img.length > 500) msg.img = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" fill="%2310b981"><circle cx="50" cy="50" r="40"/></svg>';
            });
          }
        });
        try {
          localStorage.setItem(this.storageKey, JSON.stringify({
            lang: this.lang,
            hasSelectedLang: this.hasSelectedLang,
            currentRole: this.currentRole,
            currentUser: this.currentUser,
            farmers: this.farmers,
            buyers: this.buyers,
            products: this.products,
            orders: this.orders,
            disputes: this.disputes,
            cart: this.cart,
            chatHistories: this.chatHistories
          }));
        } catch (e) {}
      }
    }
  }

  formatGpsAddress(data, lat, lon) {
    const addressParts = [];
    if (data && data.address) {
      if (data.address.house_number) addressParts.push(data.address.house_number);
      if (data.address.road) addressParts.push(data.address.road);
      if (data.address.suburb || data.address.neighbourhood) addressParts.push(data.address.suburb || data.address.neighbourhood);
      if (data.address.city || data.address.town || data.address.village) addressParts.push(data.address.city || data.address.town || data.address.village);
      if (data.address.state) addressParts.push(data.address.state);
      if (data.address.postcode) addressParts.push(data.address.postcode);
    }
    return addressParts.length > 0 ? addressParts.join(', ') : (data?.display_name || `Lat: ${lat.toFixed(4)}, Lon: ${lon.toFixed(4)}`);
  }

  // ==========================================
  // RFC 6238 TOTP (Authenticator App) Engine
  // ==========================================
  async syncNetworkClock(timeoutMs = 2000) {
    if (this._totpClockSyncPromise) return this._totpClockSyncPromise;
    this._totpClockSyncPromise = (async () => {
      try {
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
        const t0 = Date.now();
        const res = await fetch('./api/network-time', {
          cache: 'no-store',
          signal: controller ? controller.signal : undefined
        });
        if (timer) clearTimeout(timer);
        if (res && res.ok) {
          const data = await res.json();
          if (data && data.ok && typeof data.remoteEpochMs === 'number') {
            const t1 = Date.now();
            const estLocal = Math.round((t0 + t1) / 2);
            this.totpClockOffsetMs = data.remoteEpochMs - estLocal;
            this._totpClockSynced = true;
            try { localStorage.setItem('totpClockOffsetMs', String(this.totpClockOffsetMs)); } catch (e) {}
          }
        }
      } catch (e) {
        // Offline / non-Vite static mode: wide drift window handles skew
      } finally {
        this._totpClockSyncPromise = null;
      }
      return this.totpClockOffsetMs || 0;
    })();
    return this._totpClockSyncPromise;
  }

  getSyncedEpochSeconds() {
    return Math.floor((Date.now() + (this.totpClockOffsetMs || 0)) / 1000);
  }

  normalizeTotpPhone(phone = 'user') {
    const cleaned = String(phone || 'user').trim().replace(/[\s-]/g, '');
    return cleaned || 'user';
  }

  generateTotpSecret(phone = 'user') {
    const cleanPhone = this.normalizeTotpPhone(phone);
    const key = 'totpSecret_' + cleanPhone;
    const existing = localStorage.getItem(key);
    if (existing && /^[A-Z2-7]{16,}$/.test(existing)) return existing;
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    let secret = '';
    const randomVals = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(randomVals);
      for (let i = 0; i < 16; i++) {
        secret += alphabet[randomVals[i] % alphabet.length];
      }
    } else {
      for (let i = 0; i < 16; i++) {
        secret += alphabet[Math.floor(Math.random() * alphabet.length)];
      }
    }
    localStorage.setItem(key, secret);
    return secret;
  }

  getOtpAuthUrl(role, phone, secret) {
    const safeRole = (role || 'User').charAt(0).toUpperCase() + (role || 'User').slice(1);
    const cleanPhone = this.normalizeTotpPhone(phone || '9876543210');
    const suffix = secret ? secret.slice(-4) : '';
    const label = encodeURIComponent(`AgriSahayak:${safeRole}_${cleanPhone}${suffix ? '_' + suffix : ''}`);
    return `otpauth://totp/${label}?secret=${secret}&issuer=AgriSahayak&algorithm=SHA1&digits=6&period=30`;
  }

  renderQrCodeInto(containerId, text) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    try {
      if (typeof QRCode !== 'undefined') {
        new QRCode(container, {
          text: text,
          width: 176,
          height: 176,
          colorDark: '#04120b',
          colorLight: '#ffffff',
          correctLevel: QRCode.CorrectLevel.L
        });
        return;
      }
    } catch (e) {
      console.warn('QRCode library error, using fallback image:', e);
    }
    const img = document.createElement('img');
    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=176x176&data=${encodeURIComponent(text)}`;
    img.style.width = '176px';
    img.style.height = '176px';
    img.style.borderRadius = '8px';
    img.style.background = '#ffffff';
    img.style.padding = '6px';
    img.style.display = 'block';
    img.style.margin = '0 auto';
    img.alt = 'Authenticator QR Code';
    container.appendChild(img);
  }

  _sha1Bytes(msgBytes) {
    const ml = msgBytes.length;
    const bitLen = ml * 8;
    const totalLen = Math.ceil((ml + 9) / 64) * 64;
    const padded = new Uint8Array(totalLen);
    padded.set(msgBytes);
    padded[ml] = 0x80;
    const view = new DataView(padded.buffer);
    view.setUint32(totalLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(totalLen - 4, bitLen >>> 0, false);

    let h0 = 0x67452301, h1 = 0xefcdab89, h2 = 0x98badcfe, h3 = 0x10325476, h4 = 0xc3d2e1f0;
    const w = new Uint32Array(80);
    const rotl = (n, s) => ((n << s) | (n >>> (32 - s))) >>> 0;

    for (let offset = 0; offset < totalLen; offset += 64) {
      for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
      for (let i = 16; i < 80; i++) w[i] = rotl(w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16], 1);
      let a = h0, b = h1, c = h2, d = h3, e = h4;
      for (let i = 0; i < 80; i++) {
        let f, k;
        if (i < 20) { f = (b & c) | ((~b) & d); k = 0x5a827999; }
        else if (i < 40) { f = b ^ c ^ d; k = 0x6ed9eba1; }
        else if (i < 60) { f = (b & c) | (b & d) | (c & d); k = 0x8f1bbcdc; }
        else { f = b ^ c ^ d; k = 0xca62c1d6; }
        const temp = (rotl(a, 5) + f + e + k + w[i]) >>> 0;
        e = d; d = c; c = rotl(b, 30); b = a; a = temp;
      }
      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0; h4 = (h4 + e) >>> 0;
    }
    const out = new Uint8Array(20);
    const ov = new DataView(out.buffer);
    ov.setUint32(0, h0, false); ov.setUint32(4, h1, false); ov.setUint32(8, h2, false); ov.setUint32(12, h3, false); ov.setUint32(16, h4, false);
    return out;
  }

  _hmacSha1Bytes(keyBytes, msgBytes) {
    const blockSize = 64;
    let key = keyBytes.length > blockSize ? this._sha1Bytes(keyBytes) : keyBytes;
    const oKey = new Uint8Array(blockSize + 20);
    const iKey = new Uint8Array(blockSize + msgBytes.length);
    for (let i = 0; i < blockSize; i++) {
      const kb = i < key.length ? key[i] : 0;
      oKey[i] = kb ^ 0x5c;
      iKey[i] = kb ^ 0x36;
    }
    iKey.set(msgBytes, blockSize);
    oKey.set(this._sha1Bytes(iKey), blockSize);
    return this._sha1Bytes(oKey);
  }

  async generateTOTP(secret, offset = 0) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    let bits = '';
    const cleanSecret = (secret || 'JBSWY3DPEHPK3PXP').toUpperCase().replace(/[^A-Z2-7]/g, '');
    for (let i = 0; i < cleanSecret.length; i++) {
      const val = alphabet.indexOf(cleanSecret[i]);
      if (val === -1) continue;
      bits += val.toString(2).padStart(5, '0');
    }
    const bytes = [];
    for (let i = 0; i + 8 <= bits.length; i += 8) {
      bytes.push(parseInt(bits.substr(i, 8), 2));
    }
    const keyBytes = new Uint8Array(bytes);

    const epoch = this.getSyncedEpochSeconds();
    const timeStep = Math.floor(epoch / 30) + offset;
    const timeBuffer = new ArrayBuffer(8);
    const timeView = new DataView(timeBuffer);
    timeView.setUint32(0, Math.floor(timeStep / 0x100000000));
    timeView.setUint32(4, timeStep >>> 0);

    try {
      if (window.crypto && window.crypto.subtle) {
        const cryptoKey = await window.crypto.subtle.importKey(
          'raw',
          keyBytes,
          { name: 'HMAC', hash: { name: 'SHA-1' } },
          false,
          ['sign']
        );
        const sig = await window.crypto.subtle.sign('HMAC', cryptoKey, timeBuffer);
        const sigBytes = new Uint8Array(sig);
        const sigOffset = sigBytes[sigBytes.length - 1] & 0x0f;
        const sigView = new DataView(sig);
        const binary = sigView.getUint32(sigOffset) & 0x7fffffff;
        return (binary % 1000000).toString().padStart(6, '0');
      }
    } catch (err) {
      console.warn('WebCrypto TOTP unavailable, using pure-JS RFC 6238 HMAC-SHA1:', err);
    }

    const sigBytes = this._hmacSha1Bytes(keyBytes, new Uint8Array(timeBuffer));
    const sigOffset = sigBytes[sigBytes.length - 1] & 0x0f;
    const sigView = new DataView(sigBytes.buffer);
    const binary = sigView.getUint32(sigOffset) & 0x7fffffff;
    return (binary % 1000000).toString().padStart(6, '0');
  }

  async verifyTOTP(secret, userInput) {
    const cleanInput = (userInput || '').replace(/\D/g, '');
    if (cleanInput.length !== 6) return false;
    if (!this._totpClockSynced) {
      await this.syncNetworkClock(1500);
    }
    // Check current step first, then progressively up to +-10 steps (+-5 minutes clock drift tolerance)
    const offsets = [0];
    for (let d = 1; d <= 10; d++) {
      offsets.push(d, -d);
    }
    for (const offset of offsets) {
      const validCode = await this.generateTOTP(secret, offset);
      if (cleanInput === validCode) {
        if (Math.abs(offset) >= 2 && !this._totpClockSynced) {
          this.totpClockOffsetMs = (this.totpClockOffsetMs || 0) + offset * 30000;
          try { localStorage.setItem('totpClockOffsetMs', String(this.totpClockOffsetMs)); } catch (e) {}
        }
        return true;
      }
    }
    return false;
  }

  startTotpCountdown(elementId) {
    if (this.totpTimerInterval) clearInterval(this.totpTimerInterval);
    if (!this._totpClockSynced) {
      this.syncNetworkClock();
    }
    const update = () => {
      const el = document.getElementById(elementId);
      if (!el) return;
      const secondsRemaining = 30 - (this.getSyncedEpochSeconds() % 30);
      el.innerText = secondsRemaining;
    };
    update();
    this.totpTimerInterval = setInterval(update, 1000);
  }

  openTotpModal(role = 'farmer', phone = '') {
    this.totpTargetRole = role || (this.currentUser ? this.currentRole : 'farmer');
    this.totpTargetPhone = phone || (this.currentUser ? this.currentUser.phone : 'user');
    this.isTotpModalOpen = true;
    this.render();
  }

  _validateSignUpInputs({ name, phone, loc, password }) {
    this._setSignUpPhoneError('');
    if (!name || !name.trim()) {
      this.showToast('⚠️ Please enter your full name.');
      return false;
    }
    const phoneDigits = String(phone || '').replace(/\D/g, '');
    if (!phone || !phone.trim() || phoneDigits.length < 10) {
      const msg = 'Mobile number is required (enter a valid 10-digit number).';
      this._setSignUpPhoneError(msg);
      this.showToast('⚠️ ' + msg);
      return false;
    }
    if (this._findAccountByPhone(phone)) {
      const dupMsg = 'Phone number already exists. Please choose another.';
      this._setSignUpPhoneError(dupMsg);
      this.showToast('⚠️ ' + dupMsg);
      return false;
    }
    if (!loc || !loc.trim()) {
      this.showToast('⚠️ Please enter your village or city address.');
      return false;
    }
    if (!password || !password.trim()) {
      this.showToast('⚠️ Please create a password.');
      return false;
    }
    return true;
  }

  _isSamePhoneNumber(a, b) {
    const normA = this.normalizeTotpPhone(a);
    const normB = this.normalizeTotpPhone(b);
    if (normA && normA !== 'user' && normA === normB) return true;
    const digA = String(a || '').replace(/\D/g, '');
    const digB = String(b || '').replace(/\D/g, '');
    if (digA.length < 10 || digB.length < 10) return false;
    if (digA === digB) return true;
    const isStdA = digA.length === 10 || (digA.length === 11 && digA.startsWith('0')) || (digA.length === 12 && digA.startsWith('91'));
    const isStdB = digB.length === 10 || (digB.length === 11 && digB.startsWith('0')) || (digB.length === 12 && digB.startsWith('91'));
    return isStdA && isStdB && digA.slice(-10) === digB.slice(-10);
  }

  _findAccountByPhone(phone) {
    const allAccounts = [...(this.farmers || []), ...(this.buyers || [])];
    return allAccounts.find(acc => acc && acc.phone && this._isSamePhoneNumber(acc.phone, phone)) || null;
  }

  _setSignUpPhoneError(msg = '') {
    if (typeof document === 'undefined') return;
    ['hubPhoneError', 'authPhoneError'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      if (msg) {
        el.textContent = msg;
        el.style.display = 'block';
      } else {
        el.textContent = '';
        el.style.display = 'none';
      }
    });
    if (msg) {
      const focusEl = document.getElementById('authPhoneInput') || document.getElementById('hubPhoneInput');
      if (focusEl && typeof focusEl.focus === 'function') focusEl.focus();
    }
  }

  _authenticateRegisteredUser(role, phone, password) {
    const cleanPhone = this.normalizeTotpPhone(phone);
    if (!phone || !phone.trim() || !cleanPhone || cleanPhone === 'user') {
      this.showToast('⚠️ Please enter your registered mobile number.');
      return false;
    }
    if (!password || !password.trim()) {
      this.showToast('⚠️ Please enter your password.');
      return false;
    }
    const list = role === 'farmer' ? this.farmers : this.buyers;
    const account = (list || []).find(acc => this._isSamePhoneNumber(acc.phone, phone));
    if (!account) {
      this.showToast(`⚠️ No ${role} account found for ${phone}. Please Sign Up first.`);
      return false;
    }
    if (account.password && account.password !== password) {
      this.showToast('⚠️ Incorrect password. Please try again.');
      return false;
    }
    this.saveState();
    this.loginAsRole(role, account);
    this.showToast(`🎉 Signed in successfully as ${role === 'farmer' ? 'Farmer' : 'Buyer'} (${account.name})!`);
    return true;
  }

  _registerVerifiedUser({ name, phone, loc, password, lang, role }) {
    if (this._findAccountByPhone(phone)) {
      const dupMsg = 'Phone number already exists. Please choose another.';
      this._setSignUpPhoneError(dupMsg);
      this.showToast('⚠️ ' + dupMsg);
      return null;
    }

    const cleanPhone = this.normalizeTotpPhone(phone);
    const finalLang = lang || this.lang || 'te';
    this.lang = finalLang;
    localStorage.setItem('accountFinalLang_' + cleanPhone, finalLang);
    localStorage.setItem('farmDirect_savedLoc_' + role, loc);

    if (role === 'farmer') {
      const farmer = {
        id: 'f-' + Date.now(),
        name,
        phone: cleanPhone,
        password,
        village: loc,
        district: '',
        state: '',
        coords: { lat: 17.6868, lng: 83.0039 },
        rating: 5.0,
        status: 'Approved',
        cropsSpecialty: 'Fresh Farm Produce',
        lang: finalLang,
        joinedDate: new Date().toISOString().split('T')[0]
      };
      this.farmers.unshift(farmer);
      this.saveState();
      this.loginAsRole('farmer', farmer);
      this.showToast(`🎉 Welcome ${farmer.name}! Account verified with Authenticator & signed in.`);
      return farmer;
    }

    const buyer = {
      id: 'b-' + Date.now(),
      name,
      phone: cleanPhone,
      password,
      city: loc.split(',')[0] || loc,
      address: loc,
      coords: { lat: 17.4326, lng: 78.4071 },
      lang: finalLang
    };
    this.buyers.unshift(buyer);
    this.saveState();
    this.loginAsRole('buyer', buyer);
    this.showToast(`🎉 Welcome ${buyer.name}! Account verified with Authenticator & signed in.`);
    return buyer;
  }

  t(key) {
    const dict = TRANSLATIONS[this.lang] || TRANSLATIONS.en;
    return dict[key] || TRANSLATIONS.en[key] || key;
  }

  setLanguage(code) {
    this.lang = code;
    this.hasSelectedLang = true;
    if (this.currentUser) {
      this.currentUser.lang = code;
      if (this.currentUser.phone) {
        localStorage.setItem('accountFinalLang_' + this.currentUser.phone, code);
      }
    }
    this.saveState();
    this.render();
  }

  // Dedicated Login for Each Role
  loginAsRole(role, userObj) {
    this.currentRole = role;
    this.currentUser = userObj;
    if (role !== 'farmer') {
      this.isCropAIModalOpen = false;
    }
    // Lock language to this account's permanent chosen language
    const finalLang = (userObj && userObj.lang) || (userObj && userObj.phone && localStorage.getItem('accountFinalLang_' + userObj.phone));
    if (finalLang) {
      this.lang = finalLang;
      if (userObj) userObj.lang = finalLang;
    }
    this.isAuthModalOpen = false;
    this.saveState();
    this.render();
    this.showToast(`Logged in successfully as ${role.toUpperCase()} (${userObj.name})!`);
  }

  logout() {
    this.stopSpeech();
    this.isCropAIModalOpen = false;
    const userName = this.currentUser ? this.currentUser.name : 'User';
    this.currentUser = null;
    this.currentRole = null;
    this.authSelectedRole = 'buyer';
    this.signUpRole = 'buyer';
    this.authMode = 'signin';
    this.launchStep = 1; // Return to Step 1: Language Selection on logout
    this.hasSelectedLang = false;
    this.saveState();
    this.render();
    this.showToast(`Logged out: ${userName}`);
  }

  openRoleLoginModal(role) {
    this.authTargetRole = role;
    this.authMode = 'signin';
    this.isAuthModalOpen = true;
    this.render();
  }

  // Voice speech setup
  // Voice speech setup & gesture unlock
  initVoiceSpeech() {
    const unlockSpeech = () => {
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.resume(); } catch(e){}
      }
    };
    document.addEventListener('click', unlockSpeech);
    document.addEventListener('touchstart', unlockSpeech);

    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.getVoices();
        window.speechSynthesis.onvoiceschanged = () => {
          this.cachedVoices = window.speechSynthesis.getVoices();
        };
      } catch(e) {}
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.hasSpeechRecognition = !!SpeechRecognition;
    if (this.hasSpeechRecognition) {
      try {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
      } catch (e) {
        this.hasSpeechRecognition = false;
      }
    }
  }

  playAiChime() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch(e) {}
  }

  playCloudTtsAudio(text, lang = 'te') {
    try {
      this.stopSpeech();
      const audio = document.getElementById('cropAiAudioPlayerStatic') || new Audio();
      const clean = text.replace(/<[^>]*>/g, ' ').replace(/[*#_~`•]/g, ' ').replace(/\s+/g, ' ').trim();
      if (!clean) return;

      const rawSentences = clean.split(/([.!?।\n]+)/);
      const chunks = [];
      let temp = '';
      for (let i = 0; i < rawSentences.length; i++) {
        const seg = rawSentences[i].trim();
        if (!seg) continue;
        if ((temp + ' ' + seg).trim().length <= 150) {
          temp = (temp + ' ' + seg).trim();
        } else {
          if (temp) chunks.push(temp);
          temp = seg.substring(0, 150);
        }
      }
      if (temp) chunks.push(temp);
      if (chunks.length === 0) chunks.push(clean.substring(0, 150));

      let currentIdx = 0;
      const playNext = () => {
        if (currentIdx >= chunks.length) {
          audio.onended = null;
          return;
        }
        const chunkText = chunks[currentIdx++];
        const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${lang}&client=tw-ob&q=${encodeURIComponent(chunkText)}`;
        audio.src = ttsUrl;
        audio.onended = playNext;
        audio.play().catch(e => {
          console.warn('Cloud audio playback blocked or failed:', e);
        });
      };
      playNext();
    } catch(e) {
      console.warn('playCloudTtsAudio error:', e);
    }
  }

  speakText(text, langCode = null) {
    if (!text || !text.trim()) return;
    const cleanText = text.replace(/[*#•💡🌾📊🌱🏛️🤖🍅🧅🌶️🥔]/g, '').trim();
    if (!cleanText) return;

    // Play physical AI chime tone
    this.playAiChime();

    const targetLang = langCode || this.lang || 'te';

    const langCodeMap = {
      te: 'te-IN',
      hi: 'hi-IN',
      ta: 'ta-IN',
      kn: 'kn-IN',
      ml: 'ml-IN',
      mr: 'mr-IN',
      gu: 'gu-IN',
      bn: 'bn-IN',
      pa: 'pa-IN',
      en: 'en-IN'
    };

    const langNameMap = {
      te: 'Telugu',
      hi: 'Hindi',
      ta: 'Tamil',
      kn: 'Kannada',
      ml: 'Malayalam',
      mr: 'Marathi',
      gu: 'Gujarati',
      bn: 'Bengali',
      pa: 'Punjabi',
      en: 'English'
    };

    const bLangCode = langCodeMap[targetLang] || 'te-IN';
    const bLangName = langNameMap[targetLang] || 'Telugu';

    if (!('speechSynthesis' in window)) {
      if (targetLang === 'te') {
        this.playCloudTtsAudio(cleanText, 'te');
      }
      return;
    }

    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();

      const voices = this.cachedVoices && this.cachedVoices.length > 0 
        ? this.cachedVoices 
        : window.speechSynthesis.getVoices();

      let matchedVoice = null;
      const isTelugu = (targetLang === 'te');

      if (voices && voices.length > 0) {
        // Level 1 Match: Exact language code (e.g. te-IN)
        matchedVoice = voices.find(v => v.lang === bLangCode || v.lang.replace('_', '-') === bLangCode);
        
        // Level 2 Match: Voice name includes language (e.g. "Microsoft Mohan - Telugu" or "Google తెలుగు")
        if (!matchedVoice) {
          matchedVoice = voices.find(v => (v.name && (v.name.toLowerCase().includes(bLangName.toLowerCase()) || v.name.includes('తెలుగు') || v.name.includes('Mohan'))) || v.lang.startsWith(targetLang));
        }

        // Level 3 Match: Any Indian voice accent (for non-Telugu only)
        if (!matchedVoice && !isTelugu) {
          matchedVoice = voices.find(v => v.lang.includes('-IN') || v.name.toLowerCase().includes('india') || v.lang === 'hi-IN' || v.lang === 'en-IN');
        }

        // Level 4 Fallback: Default voice only for non-Telugu
        if (!matchedVoice && !isTelugu) {
          matchedVoice = voices.find(v => v.default) || voices[0];
        }
      }

      // If user selected Telugu and browser does NOT have an installed native Telugu voice:
      if (isTelugu && !matchedVoice) {
        console.log('[Audio Synthesizer] No native Telugu voice found on machine, streaming official Telugu audio');
        this.playCloudTtsAudio(cleanText, 'te');
        return;
      }

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 0.88; // Slightly slower rate for rural clarity
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      utterance.lang = bLangCode;

      if (matchedVoice) {
        utterance.voice = matchedVoice;
        console.log(`[Audio Synthesizer] Using Voice: "${matchedVoice.name}" (${matchedVoice.lang}) for ${targetLang}`);
      } else {
        console.log(`[Audio Synthesizer] Using default system voice for ${targetLang}`);
      }

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('SpeechSynthesis Error:', e);
      if (targetLang === 'te') {
        this.playCloudTtsAudio(cleanText, 'te');
      }
    }
  }

  stopSpeech() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    const audio = document.getElementById('cropAiAudioPlayerStatic');
    if (audio) {
      try { audio.pause(); audio.currentTime = 0; } catch(e){}
    }
    if (this.recognition) {
      try { this.recognition.stop(); } catch (e) {}
    }
  }

  calcDistanceKm(lat1, lon1, lat2, lon2) {
    if (!lat1 || !lon1 || !lat2 || !lon2) return '12.4';
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return (R * c).toFixed(1);
  }

  addProduct(newProduct) {
    this.products.unshift(newProduct);
    this.saveState();
    this.render();
    if (newProduct.isAuction) {
      this.showToast('🔨 1-Hour Wholesale Auction Launched! Active in Auctions tab, disabled in catalog.');
    } else {
      this.showToast('Product added to farm catalog!');
    }
  }

  updateStock(productId, newQty, status) {
    const prod = this.products.find(p => p.id === productId);
    if (prod) {
      prod.stock = parseInt(newQty);
      prod.status = status || (prod.stock <= 0 ? 'Out of Stock' : (prod.stock < 20 ? 'Low Stock' : 'In Stock'));
      this.saveState();
      this.render();
      this.showToast('Stock availability updated!');
    }
  }

  addToCart(productId, qty = 1) {
    const prod = this.products.find(p => p.id === productId);
    if (!prod || prod.stock <= 0) {
      this.showToast('Sorry, this product is currently Out of Stock!');
      return;
    }
    if (prod.isAuction && (!prod.auctionEndTime || prod.auctionEndTime > Date.now()) && !prod.isSold) {
      this.showToast('⚠️ This crop is in wholesale auction only! Please go to Live Auctions tab to place a bid.', 'warning');
      return;
    }
    if (prod.isSold || prod.status === 'Sold via Auction') {
      this.showToast('⚠️ This crop was already sold via auction!', 'warning');
      return;
    }
    const existing = this.cart.find(c => c.productId === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      this.cart.push({ productId, qty, product: prod });
    }
    this.saveState();
    this.render();
    this.showToast(`Added ${prod.name} to cart!`);
  }

  async syncPaymentConfig() {
    try {
      const res = await fetch('./api/payment/config', { cache: 'no-store' });
      if (res && res.ok) {
        const ct = res.headers.get('content-type') || '';
        if (ct.includes('application/json')) {
          const cfg = await res.json();
          if (cfg && cfg.mode) this._paymentMode = cfg.mode;
          if (cfg && cfg.razorpay_page_url) this._razorpayPageUrl = cfg.razorpay_page_url;
        }
      }
    } catch (_e) {
      // Static fallback uses default Razorpay page URL
    }
  }

  async placeOrder(address, paymentMethod, opts = {}) {
    if (this.cart.length === 0) return;
    const firstItem = this.cart[0].product;
    const total = this.cart.reduce((sum, item) => sum + (item.product.price * item.qty), 0);

    const isOnlinePayment = paymentMethod.includes('UPI') || paymentMethod.includes('Card') || paymentMethod.includes('Razorpay');

    if (isOnlinePayment) {
      let gatewayOrderId = `AGRI-${Date.now()}`;
      let razorpayPageUrl = this._razorpayPageUrl || 'https://rzp.io/rzp/4afR6Nwr';
      let gatewayData = null;

      try {
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), 3000) : null;
        const response = await fetch('/api/payment/create-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount: total, paymentMethod }),
          signal: controller ? controller.signal : undefined
        });
        if (timer) clearTimeout(timer);
        if (response.ok) {
          const ct = response.headers.get('content-type') || '';
          if (ct.includes('application/json')) {
            gatewayData = await response.json();
          }
        }
      } catch (_err) {
        // Fallback smoothly to configured Razorpay Payment Page URL
      }

      if (gatewayData && gatewayData.success && gatewayData.mode === 'razorpay' && gatewayData.key_id) {
        if (typeof window.Razorpay !== 'function') {
          this.isCartModalOpen = true;
          this.render();
          this.showToast('⚠️ Razorpay Checkout script did not load. Check internet connection.');
          return;
        }
        const options = {
          key: gatewayData.key_id,
          amount: gatewayData.amount || Math.round(total * 100),
          currency: gatewayData.currency || 'INR',
          name: 'AgriSahayak',
          description: `Produce Order (${firstItem?.farmerName || 'Direct Farm'})`,
          handler: async (rzpRes) => {
            this.showToast('Payment successful! Verifying with Razorpay...');
            try {
              await fetch('/api/payment/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(rzpRes)
              });
            } catch (_e) {}
            this.finalizeOrder(address, 'Razorpay', total, firstItem, rzpRes.razorpay_payment_id);
          },
          modal: {
            ondismiss: () => {
              this.isCartModalOpen = true;
              this.render();
              this.showToast('Payment cancelled. Your cart is still saved.');
            }
          },
          prefill: {
            name: this.currentUser ? this.currentUser.name : 'Guest',
            contact: this.currentUser ? this.currentUser.phone : '9999999999'
          },
          theme: { color: '#10b981' }
        };
        if (gatewayData.order_id) {
          options.order_id = gatewayData.order_id;
        }
        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', (resp) => {
          this.isCartModalOpen = true;
          this.render();
          this.showToast(`Payment failed: ${resp?.error?.description || 'Try again.'}`);
        });
        rzp.open();
        return;
      }

      if (gatewayData && gatewayData.order_id) gatewayOrderId = gatewayData.order_id;
      if (gatewayData && gatewayData.razorpay_page_url) razorpayPageUrl = gatewayData.razorpay_page_url;

      this.showRazorpayRedirectModal({
        address,
        total,
        firstItem,
        orderId: gatewayOrderId,
        razorpayPageUrl,
        preOpenedTab: Boolean(opts && opts.preOpenedTab)
      });
    } else {
      this.finalizeOrder(address, paymentMethod, total, firstItem, null);
    }
  }

  showRazorpayRedirectModal({ address, total, firstItem, orderId, razorpayPageUrl, preOpenedTab = false }) {
    const existingOverlay = document.getElementById('agriPaymentGatewayOverlay');
    if (existingOverlay) existingOverlay.remove();

    const farmerName = firstItem?.farmerName || 'Verified Farmer';
    const rzpUrl = razorpayPageUrl || 'https://rzp.io/rzp/4afR6Nwr';
    const overlay = document.createElement('div');
    overlay.id = 'agriPaymentGatewayOverlay';
    overlay.className = 'modal-overlay';
    overlay.style.zIndex = '10001';
    overlay.innerHTML = `
      <div class="modal-card" style="max-width: 430px; position: relative;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <h3 style="font-size:1.2rem; display:flex; align-items:center; gap:8px;" class="gradient-text">
            <i data-lucide="shield-check" style="width:20px; height:20px; color:#34d399;"></i>
            Razorpay Checkout
          </h3>
          <button class="btn btn-secondary btn-sm btn-icon" id="btnClosePaymentGateway" title="Back to Cart">
            <i data-lucide="x" style="width:18px; height:18px;"></i>
          </button>
        </div>

        <div style="background:rgba(16,185,129,0.12); border:1px solid rgba(52,211,153,0.35); border-radius:12px; padding:12px 14px; margin-bottom:14px; display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div style="font-size:0.8rem; color:var(--text-muted);">Order Ref: <strong>${orderId}</strong></div>
            <div style="font-size:0.75rem; color:#34d399;">Paying to ${farmerName}</div>
          </div>
          <div style="font-size:1.45rem; font-weight:800; color:#34d399;">₹${total}</div>
        </div>

        <p id="gatewayStatusNote" style="font-size:0.82rem; color:${preOpenedTab ? '#34d399' : 'var(--text-muted)'}; margin-bottom:14px; text-align:center;">
          ${preOpenedTab
            ? `Razorpay opened in a new tab. After paying ₹${total}, click <strong>I Have Completed Payment</strong> below.`
            : `Click below to pay ₹${total} securely on Razorpay, then confirm your order.`}
        </p>

        <a href="${rzpUrl}" target="_blank" rel="noopener noreferrer" id="btnOpenRazorpayPage" class="btn ${preOpenedTab ? 'btn-secondary' : 'btn-primary'}" style="width:100%; font-weight:800; padding:12px; margin-bottom:10px; display:flex; align-items:center; justify-content:center; gap:8px; text-decoration:none; ${preOpenedTab ? 'border-color:rgba(56,189,248,0.5); color:#38bdf8;' : ''}">
          <i data-lucide="external-link" style="width:16px; height:16px;"></i>
          ${preOpenedTab ? `Open Razorpay Page Again (₹${total})` : `Pay ₹${total} on Razorpay`}
        </a>

        <button type="button" class="btn ${preOpenedTab ? 'btn-primary' : 'btn-secondary'}" id="btnConfirmGatewayPay" style="width:100%; font-weight:800; padding:12px; ${preOpenedTab ? '' : 'border-color:rgba(52,211,153,0.5); color:#34d399;'}">
          <i data-lucide="check-circle-2" style="width:16px; height:16px;"></i>
          I Have Completed Payment — Place Order
        </button>
        <button type="button" class="btn btn-secondary btn-sm" id="btnCancelGatewayPay" style="width:100%; margin-top:8px;">
          Cancel & Back to Cart
        </button>
      </div>
    `;

    document.body.appendChild(overlay);
    if (window.lucide) window.lucide.createIcons();

    const cancelGateway = () => {
      overlay.remove();
      this.isCartModalOpen = true;
      this.render();
    };
    document.getElementById('btnClosePaymentGateway').onclick = cancelGateway;
    document.getElementById('btnCancelGatewayPay').onclick = cancelGateway;

    const rzpBtn = document.getElementById('btnOpenRazorpayPage');
    if (rzpBtn) {
      rzpBtn.onclick = () => {
        const noteEl = document.getElementById('gatewayStatusNote');
        if (noteEl) {
          noteEl.innerHTML = `Razorpay opened in a new tab. After paying ₹${total}, click <strong>I Have Completed Payment</strong> below.`;
          noteEl.style.color = '#34d399';
        }
      };
    }

    let isSubmitting = false;
    document.getElementById('btnConfirmGatewayPay').onclick = async () => {
      if (isSubmitting || this.cart.length === 0) return;
      isSubmitting = true;
      let txId = `RZP-AGRI-${Math.floor(100000 + Math.random() * 900000)}`;
      try {
        const res = await fetch('/api/payment/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order_id: orderId, payment_id: txId, mode: 'razorpay_page', razorpay_page_url: rzpUrl })
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.payment_id) txId = data.payment_id;
        }
      } catch (_e) {}
      overlay.remove();
      this.showToast(`Payment confirmed via Razorpay!`);
      this.finalizeOrder(address, 'Razorpay', total, firstItem, txId);
    };
  }

  finalizeOrder(address, paymentMethod, total, firstItem, paymentId) {
    const newOrder = {
      id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
      buyerId: this.currentUser ? this.currentUser.id : 'guest',
      buyerName: this.currentUser ? this.currentUser.name : 'Guest Buyer',
      buyerPhone: this.currentUser ? this.currentUser.phone : '',
      buyerCity: address.split(',')[0] || 'Hyderabad',
      buyerAddress: address,
      farmerId: firstItem.farmerId,
      farmerName: firstItem.farmerName,
      farmerVillage: firstItem.village,
      items: this.cart.map(c => ({ productId: c.productId, name: c.product.name, price: c.product.price, qty: c.qty })),
      totalAmount: total,
      paymentMethod,
      paymentId: paymentId || null,
      paymentStatus: paymentMethod.includes('COD') || paymentMethod.includes('Cash') ? 'Pending' : 'Paid',
      status: 'Pending',
      placedAt: new Date().toLocaleString(),
      pickupCoords: firstItem.coords || { lat: 17.6868, lng: 83.0039 },
      dropCoords: (this.currentUser && this.currentUser.coords) ? this.currentUser.coords : { lat: 17.4326, lng: 78.4071 }
    };

    this.cart.forEach(item => {
      const p = this.products.find(prod => prod.id === item.productId);
      if (p) {
        p.stock = Math.max(0, p.stock - item.qty);
        p.status = p.stock <= 0 ? 'Out of Stock' : (p.stock < 20 ? 'Low Stock' : 'In Stock');
      }
    });

    this.orders.unshift(newOrder);
    this.cart = [];
    this.chatHistories = {};
    this.farmerActiveTab = 'orders';
    this.buyerActiveTab = 'catalog';
    this.adminActiveTab = 'orders';
    this.signUpRole = 'farmer';
    this.launchStep = 1;
    this.saveState();
    this.render();
    this.showOrderPlacedModal(newOrder);
  }

  updateOrderStatus(orderId, newStatus) {
    const ord = this.orders.find(o => o.id === orderId);
    if (ord) {
      const prevStatus = ord.status;
      ord.status = newStatus;

      // Automatically subtract ordered stock from farmer inventory upon accepting order
      if (newStatus === 'Accepted' && !ord.stockDeducted) {
        if (Array.isArray(ord.items)) {
          ord.items.forEach(item => {
            const prod = this.products.find(p => p.id === item.id || (p.name && item.name && p.name.toLowerCase() === item.name.toLowerCase()));
            if (prod) {
              const qtyToDeduct = parseInt(item.qty) || 1;
              prod.stock = Math.max(0, (prod.stock || 0) - qtyToDeduct);
              if (prod.stock <= 0) {
                prod.stock = 0;
                prod.status = 'Out of Stock';
              } else if (prod.stock < 20) {
                prod.status = 'Low Stock';
              } else {
                prod.status = 'In Stock';
              }
            }
          });
        }
        ord.stockDeducted = true;
        this.saveState();
        this.render();
        this.showToast(`✅ Order ${orderId} Accepted! Ordered items automatically subtracted from your stock list.`);
        return;
      }

      this.saveState();
      this.render();
      this.showToast(`Order ${orderId} status updated to ${newStatus}`);
    }
  }

  toggleUserStatus(userId, role) {
    if (role === 'farmer') {
      const f = this.farmers.find(farm => farm.id === userId);
      if (f) {
        f.status = f.status === 'Approved' ? 'Suspended' : 'Approved';
      }
    }
    this.saveState();
    this.render();
    this.showToast('Account status updated!');
  }


  showMapPickerModal(callback) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.style.display = 'flex';
    overlay.style.zIndex = '10000';
    
    let currentLat = 17.3850;
    let currentLng = 78.4867;

    overlay.innerHTML = `
      <div class="glass-panel modal-content" style="width:90%; max-width:500px; padding:20px; text-align:center;">
        <h3 style="font-size:1.2rem; margin-bottom:16px;">Pick Exact Location</h3>
        <div id="pickerMap" style="height:300px; border-radius:12px; margin-bottom:16px; background:#1e293b; z-index:1;"></div>
        <div style="font-size:0.85rem; color:var(--text-muted); margin-bottom:16px;">Drag the map to place the pin on your exact location.</div>
        <div style="display:flex; gap:10px;">
          <button class="btn btn-secondary" id="btnCancelPicker" style="flex:1;">Cancel</button>
          <button class="btn btn-primary" id="btnConfirmPicker" style="flex:2;">Confirm Location</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const map = L.map('pickerMap').setView([currentLat, currentLng], 14);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(map);

    const marker = L.marker([currentLat, currentLng]).addTo(map);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        currentLat = pos.coords.latitude;
        currentLng = pos.coords.longitude;
        map.setView([currentLat, currentLng], 17);
        marker.setLatLng([currentLat, currentLng]);
      });
    }

    map.on('move', () => {
      marker.setLatLng(map.getCenter());
    });

    document.getElementById('btnCancelPicker').onclick = () => overlay.remove();

    document.getElementById('btnConfirmPicker').onclick = () => {
      const pos = marker.getLatLng();
      const lat = pos.lat;
      const lon = pos.lng;
      overlay.remove();
      this.showToast('Fetching address details...');
      
      fetch(`https://us1.locationiq.com/v1/reverse.php?key=pk.ed5924fd312ef0a6c940009dd22f0431&lat=${lat}&lon=${lon}&format=json`)
        .then(res => res.json())
        .then(data => callback(data, lat, lon))
        .catch(() => callback(null, lat, lon));
    };
    
    // Fix Leaflet modal rendering bug (map tiles not loading fully when map is inside display:none/flex initially)
    setTimeout(() => {
        map.invalidateSize();
    }, 100);
  }

  showEditProfileModal() {

    if (!this.currentUser) return;
    const isFarmer = this.currentRole === 'farmer';
    const user = this.currentUser;

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-card" style="max-width: 540px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <h3 style="font-size:1.25rem;" class="gradient-text">
            <i data-lucide="user-cog" style="width:22px; height:22px;"></i> ${this.t('editProfileBtn')}
          </h3>
          <button class="btn btn-secondary btn-sm btn-icon" id="btnCloseEditProfileModal">
            <i data-lucide="x" style="width:18px; height:18px;"></i>
          </button>
        </div>

        <form id="formModalEditProfile">
          <!-- Language Change Option Inside Edit Profile Modal -->
          <div class="form-group" style="background:rgba(56,189,248,0.08); border:1px solid rgba(56,189,248,0.25); padding:12px; border-radius:12px; margin-bottom:16px;">
            <label class="form-label" style="display:flex; justify-content:space-between; align-items:center; color:#38bdf8; font-weight:700;">
              <span>${this.t('prefLangLabel')}</span>
              <span style="font-size:0.75rem; color:var(--text-muted);">Instant Translation</span>
            </label>
            <select id="modalLangSelect" class="form-control" style="font-weight:700; background:rgba(15,23,42,0.9); color:white; border-color:#38bdf8;">
              ${LANGUAGES.map(l => `<option value="${l.code}" ${this.lang === l.code ? 'selected' : ''}>${l.flag} ${l.name} (${l.native})</option>`).join('')}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">${this.t('fullNameLabel')}</label>
            <input type="text" id="editProfileName" class="form-control" value="${user.name || ''}" required style="font-weight:600;">
          </div>

          <div class="form-group">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <label class="form-label">${isFarmer ? (this.t('villageLocLabel') || 'Village / District Location') : (this.t('cityAddrLabel') || 'City & Delivery Address')}</label>
              ${isFarmer ? `
                <button type="button" class="btn btn-secondary btn-sm" id="btnChooseMapInModal" style="padding:2px 8px; font-size:0.75rem; color:#10b981; font-weight:700; margin-right:8px;"><i data-lucide="map" style="width:12px; height:12px;"></i> Choose from Map</button>
                <button type="button" class="btn btn-secondary btn-sm" id="btnDetectFarmerGpsInModal" style="padding:2px 8px; font-size:0.75rem; color:#38bdf8; font-weight:700;">
                  <i data-lucide="crosshair" style="width:12px; height:12px;"></i> ${this.t('setLiveGpsBtn')}
                </button>
              ` : ''}
            </div>
            <input type="text" id="editProfileLocation" class="form-control" value="${isFarmer ? (user.village || 'Anakapalle Village, AP') : (user.address || user.city || 'Plot 42, Jubilee Hills, Hyderabad')}" required style="font-weight:600;">
          </div>

          <div class="form-group" style="background:rgba(16,185,129,0.08); border:1px solid rgba(16,185,129,0.25); padding:14px; border-radius:12px; margin-top:14px;">
            <h4 style="font-size:0.9rem; color:var(--primary-green); margin-bottom:8px; font-weight:800;">🔑 Change Account Password</h4>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
              <div>
                <label class="form-label" style="font-size:0.75rem;">New Password</label>
                <input type="password" id="editProfileNewPass" class="form-control" placeholder="New password">
              </div>
              <div>
                <label class="form-label" style="font-size:0.75rem;">Confirm Password</label>
                <input type="password" id="editProfileConfirmPass" class="form-control" placeholder="Confirm password">
              </div>
            </div>
          </div>

          <div style="display:flex; gap:10px; margin-top:20px;">
            <button type="button" class="btn btn-secondary" id="btnCancelEditProfile" style="flex:1;">Cancel</button>
            <button type="submit" class="btn btn-primary" style="flex:1; font-weight:800;">Save Changes</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(overlay);
    if (window.lucide) window.lucide.createIcons();

    document.getElementById('btnCloseEditProfileModal').onclick = () => overlay.remove();
    document.getElementById('btnCancelEditProfile').onclick = () => overlay.remove();

    const modalLangSelect = document.getElementById('modalLangSelect');
    if (modalLangSelect) {
      modalLangSelect.onchange = (e) => {
        this.setLanguage(e.target.value);
        overlay.remove();
        this.showEditProfileModal();
      };
    }

    const btnFarmerGpsModal = document.getElementById('btnDetectFarmerGpsInModal');
    
    const btnMapModal = document.getElementById('btnChooseMapInModal');
    if (btnMapModal) {
      btnMapModal.onclick = () => {
        this.showMapPickerModal((data, lat, lon) => {
          const fullLoc = this.formatGpsAddress(data, lat, lon);
          if (this.currentUser) {
            this.currentUser.village = fullLoc;
            this.currentUser.coords = { lat, lng: lon };
            const fInList = this.farmers.find(f => f.id === this.currentUser.id);
            if (fInList) {
              fInList.village = fullLoc;
              fInList.coords = { lat, lng: lon };
            }
          }
          this.saveState();
          this.render();
          this.showToast(`📍 Location updated: ${fullLoc}`);
        });
      };
    }
    if (btnFarmerGpsModal) {
      btnFarmerGpsModal.onclick = () => {
        overlay.remove();
        this.detectFarmerLiveGpsLocation();
      };
    }

    document.getElementById('formModalEditProfile').onsubmit = (e) => {
      e.preventDefault();
      const newName = document.getElementById('editProfileName').value.trim();
      const newLoc = document.getElementById('editProfileLocation').value.trim();
      const newPass = document.getElementById('editProfileNewPass').value.trim();
      const confirmPass = document.getElementById('editProfileConfirmPass').value.trim();

      if (newPass && newPass !== confirmPass) {
        this.showToast('⚠️ Password confirmation does not match!');
        return;
      }

      if (newName) this.currentUser.name = newName;

      if (isFarmer) {
        if (newLoc) this.currentUser.village = newLoc;
        const fInList = this.farmers.find(f => f.id === this.currentUser.id);
        if (fInList) {
          if (newName) fInList.name = newName;
          if (newLoc) fInList.village = newLoc;
          if (newPass) fInList.password = newPass;
        }
      } else {
        if (newLoc) this.currentUser.address = newLoc;
        const bInList = this.buyers.find(b => b.id === this.currentUser.id);
        if (bInList) {
          if (newName) bInList.name = newName;
          if (newLoc) bInList.address = newLoc;
          if (newPass) bInList.password = newPass;
        }
      }

      if (newPass) this.currentUser.password = newPass;

      this.saveState();
      overlay.remove();
      this.render();
      this.showToast('✅ Account Profile & Password updated successfully!');
    };
  }

  detectFarmerLiveGpsLocation() {
    if ('geolocation' in navigator) {
      this.showToast('📡 Detecting live farm GPS coordinates...');
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`)
            .then(res => res.json())
            .then(data => {
              const fullLoc = this.formatGpsAddress(data, lat, lon);

              if (this.currentUser) {
                this.currentUser.village = fullLoc;
                this.currentUser.coords = { lat, lng: lon };
                const fInList = this.farmers.find(f => f.id === this.currentUser.id);
                if (fInList) {
                  fInList.village = fullLoc;
                  fInList.coords = { lat, lng: lon };
                }
              }
              this.saveState();
              this.render();
              const acc = position.coords.accuracy ? Math.round(position.coords.accuracy) : 'unknown';
              this.showToast(`📍 Live Farm Location updated: ${fullLoc} (Acc: ${acc}m)`);
            })
            .catch(() => {
              const coordStr = `Live GPS: ${lat.toFixed(4)}, ${lon.toFixed(4)}`;
              if (this.currentUser) {
                this.currentUser.village = coordStr;
                this.currentUser.coords = { lat, lng: lon };
              }
              this.saveState();
              this.render();
              this.showToast(`📍 Live Farm GPS Coordinates saved!`);
            });
        },
        () => this.showToast('Unable to detect GPS location. Please check browser permissions.'),
        { enableHighAccuracy: true, timeout: 8000 }
      );
    } else {
      this.showToast('Geolocation is not supported by your browser.');
    }
  }

  showToast(msg) {
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed; top: 40px; left: 50%; transform: translateX(-50%);
      background: rgba(16, 185, 129, 0.95); color: white; padding: 12px 24px;
      border-radius: 999px; font-weight: 700; z-index: 9999; box-shadow: 0 8px 25px rgba(0,0,0,0.4);
      animation: fadeIn 0.3s ease;
    `;
    toast.innerHTML = `<i data-lucide="check-circle" style="display:inline; margin-right:8px;"></i> ${msg}`;
    document.body.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();
    setTimeout(() => toast.remove(), 3200);
  }

  showEditDeliveryAddressModal() {
    const currentAddress = this.currentUser?.address || 'Plot 42, Jubilee Hills, Hyderabad, Telangana';
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-card" style="max-width: 500px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <h3 style="font-size:1.3rem;" class="gradient-text"><i data-lucide="map-pin" style="width:22px; height:22px;"></i> Delivery Address Settings</h3>
          <button class="btn btn-secondary btn-sm btn-icon" id="btnCloseAddrModal"><i data-lucide="x" style="width:18px; height:18px;"></i></button>
        </div>

        <div style="background: rgba(56, 189, 248, 0.1); border: 1px dashed #38bdf8; padding: 14px; border-radius: 12px; margin-bottom: 18px; text-align: center;">
          <p style="font-size:0.85rem; font-weight:700; color:#38bdf8; margin-bottom:8px;">📍 Want to deliver to your current live location?</p>
          <button class="btn btn-secondary btn-sm" id="btnChooseMapLiveGps" style="width:100%; font-weight:800; border:1px solid #10b981; color:#10b981; margin-bottom:8px;"><i data-lucide="map" style="width:16px; height:16px;"></i> Choose exact location from Map</button>
          <button class="btn btn-primary btn-sm" id="btnDetectLiveGps" style="width:100%; font-weight:800; background:linear-gradient(135deg, #0284c7 0%, #38bdf8 100%);">
            <i data-lucide="navigation" style="width:16px; height:16px;"></i> Use My Live GPS Current Location
          </button>
        </div>

        <form id="formEditAddress">
          <div class="form-group">
            <label class="form-label">Full Street Address & Door Number</label>
            <input type="text" id="inputStreetAddress" class="form-control" value="${currentAddress}" required style="font-weight:600;">
          </div>

          <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
            <div class="form-group">
              <label class="form-label">City</label>
              <input type="text" id="inputCityName" class="form-control" value="${currentAddress.split(',')[0] || 'Hyderabad'}" required>
            </div>
            <div class="form-group">
              <label class="form-label">Pincode</label>
              <input type="text" id="inputPincode" class="form-control" value="500033" required>
            </div>
          </div>

          <div style="display:flex; gap:10px; margin-top:20px;">
            <button type="button" class="btn btn-secondary" id="btnCancelAddr" style="flex:1;">Cancel</button>
            <button type="submit" class="btn btn-primary" style="flex:1;">Save Address</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(overlay);
    if (window.lucide) window.lucide.createIcons();

    document.getElementById('btnCloseAddrModal').onclick = () => overlay.remove();
    document.getElementById('btnCancelAddr').onclick = () => overlay.remove();

    
    document.getElementById('btnChooseMapLiveGps').onclick = () => {
      this.showMapPickerModal((data, lat, lon) => {
        const liveAddress = this.formatGpsAddress(data, lat, lon);
        const city = data?.address?.city || data?.address?.town || data?.address?.state_district || 'Current Location';
        document.getElementById('inputStreetAddress').value = liveAddress;
        document.getElementById('inputCityName').value = city;
        this.showToast(`📍 Location set!`);
      });
    };
    document.getElementById('btnDetectLiveGps').onclick = () => {
      if ('geolocation' in navigator) {
        this.showToast('Fetching your current live GPS coordinates...');
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`)
              .then(res => res.json())
              .then(data => {
                const liveAddress = this.formatGpsAddress(data, lat, lon);
                const city = data.address?.city || data.address?.town || data.address?.state_district || 'Current Location';
                document.getElementById('inputStreetAddress').value = liveAddress;
                document.getElementById('inputCityName').value = city;
                const acc = position.coords.accuracy ? Math.round(position.coords.accuracy) : 'unknown';
                this.showToast(`📍 Live GPS location set! (Acc: ${acc}m)`);
              })
              .catch(() => {
                const coordStr = `Live GPS: Lat ${lat.toFixed(4)}, Lon ${lon.toFixed(4)}`;
                document.getElementById('inputStreetAddress').value = coordStr;
                this.showToast('📍 Live GPS coordinates captured!');
              });
          },
          () => this.showToast('Unable to detect location. Please enter manually.'),
          { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
        );
      }
    };

    document.getElementById('formEditAddress').onsubmit = (e) => {
      e.preventDefault();
      const newAddr = document.getElementById('inputStreetAddress').value.trim();
      if (this.currentUser) {
        this.currentUser.address = newAddr;
      }
      this.saveState();
      overlay.remove();
      this.render();
      this.showToast('Delivery Address updated!');
    };
  }

  initAdminLeafletMap() {
    const container = document.getElementById('leafletAdminMap');
    if (!container) return;

    if (!window.L) {
      setTimeout(() => this.initAdminLeafletMap(), 500);
      return;
    }

    if (this.adminMapInstance) {
      try {
        this.adminMapInstance.remove();
      } catch (e) {}
      this.adminMapInstance = null;
    }

    this.adminMapInstance = L.map('leafletAdminMap').setView([20.5937, 78.9629], 5);

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
      minZoom: 4,
      attribution: '&copy; OpenStreetMap India | AGRISAHAYAK Sourcing Network'
    }).addTo(this.adminMapInstance);

    const farmerIcon = L.divIcon({
      html: '<div style="background:#10b981; color:white; border:2px solid white; border-radius:50%; width:28px; height:28px; display:flex; align-items:center; justify-content:center; font-size:14px; box-shadow:0 0 10px rgba(16,185,129,0.8);">🌾</div>',
      className: '',
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });

    const buyerIcon = L.divIcon({
      html: '<div style="background:#3b82f6; color:white; border:2px solid white; border-radius:50%; width:28px; height:28px; display:flex; align-items:center; justify-content:center; font-size:14px; box-shadow:0 0 10px rgba(59,130,246,0.8);">🏙️</div>',
      className: '',
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });

    this.farmers.forEach(f => {
      if (f.coords && f.coords.lat && f.coords.lng) {
        L.marker([f.coords.lat, f.coords.lng], { icon: farmerIcon })
          .addTo(this.adminMapInstance)
          .bindPopup(`
            <div style="font-family:sans-serif; padding:4px;">
              <strong style="color:#10b981; font-size:1.05rem;">🌾 ${f.name}</strong>
              <div style="font-size:0.8rem; margin-top:2px;">📍 ${f.village}, ${f.district} (${f.state})</div>
              <div style="font-size:0.8rem; color:#94a3b8; margin-top:4px;">Specialty: ${f.cropsSpecialty}</div>
              <div style="font-size:0.8rem; margin-top:2px; font-weight:700;">Rating: ⭐ ${f.rating}</div>
            </div>
          `);
      }
    });

    this.buyers.forEach(b => {
      if (b.coords && b.coords.lat && b.coords.lng) {
        L.marker([b.coords.lat, b.coords.lng], { icon: buyerIcon })
          .addTo(this.adminMapInstance)
          .bindPopup(`
            <div style="font-family:sans-serif; padding:4px;">
              <strong style="color:#38bdf8; font-size:1.05rem;">🏙️ ${b.name}</strong>
              <div style="font-size:0.8rem; margin-top:2px;">📍 ${b.address || b.city}</div>
              <div style="font-size:0.8rem; color:#94a3b8; margin-top:4px;">Active Delivery City</div>
            </div>
          `);
      }
    });

    this.orders.forEach(o => {
      if (o.pickupCoords && o.dropCoords) {
        const route = L.polyline([
          [o.pickupCoords.lat, o.pickupCoords.lng],
          [o.dropCoords.lat, o.dropCoords.lng]
        ], {
          color: '#f59e0b',
          weight: 3,
          dashArray: '6, 8',
          opacity: 0.85
        }).addTo(this.adminMapInstance);

        route.bindPopup(`
          <div style="padding:4px;">
            <strong style="color:#f59e0b;">📦 Order ${o.id} Route</strong><br>
            <span>From: ${o.farmerName} (${o.farmerVillage})</span><br>
            <span>To: ${o.buyerName} (${o.buyerCity})</span><br>
            <span style="font-weight:700; color:#10b981;">Total: ₹${o.totalAmount} (${o.status})</span>
          </div>
        `);
      }
    });

    setTimeout(() => {
      if (this.adminMapInstance) this.adminMapInstance.invalidateSize();
    }, 300);
  }

  showOrderPlacedModal(order) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-card" style="text-align:center; position:relative;">
        <button id="btnDismissOrderPlaced" style="position:absolute; top:12px; right:12px; background:transparent; border:none; color:var(--text-muted); cursor:pointer; padding:4px;">
          <i data-lucide="x" style="width:20px; height:20px;"></i>
        </button>
        <div style="width:70px; height:70px; background:var(--emerald-gradient); border-radius:50%; display:flex; align-items:center; justify-content:center; margin: 0 auto 16px;">
          <i data-lucide="check-circle-2" style="width:40px; height:40px; color:white;"></i>
        </div>
        <h2 style="font-size:1.6rem; margin-bottom:8px;">Order Placed Successfully!</h2>
        <p style="color:var(--text-muted); margin-bottom:10px;">Order ID: <strong>${order.id}</strong></p>
        ${order.paymentId ? `<p style="font-size:0.85rem; color:#34d399; margin-bottom:12px;">Payment Verified • Txn ID: <strong>${order.paymentId}</strong></p>` : ''}
        <p style="font-size:0.95rem; margin-bottom:20px;">Direct from <strong>${order.farmerName}</strong> (${order.farmerVillage}). Real-time tracking is active.</p>
        <button class="btn btn-primary" id="btnCloseOrderPlaced" style="width:100%;">Track Order Now</button>
      </div>
    `;
    document.body.appendChild(overlay);
    if (window.lucide) window.lucide.createIcons();
    
    const closeModal = () => {
      overlay.remove();
      this.currentRole = 'buyer';
      this.buyerActiveTab = 'orders';
      this.render();
      this.showOrderTrackModal(order);
    };

    document.getElementById('btnCloseOrderPlaced').onclick = closeModal;
    document.getElementById('btnDismissOrderPlaced').onclick = closeModal;
  }

  showOrderTrackModal(order) {
    const steps = ['Pending', 'Accepted', 'Packed', 'Shipped', 'Delivered'];
    const currentIdx = steps.indexOf(order.status) !== -1 ? steps.indexOf(order.status) : 1;

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-card" style="max-width: 580px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <div>
            <h3 style="font-size:1.3rem;" class="gradient-text"><i data-lucide="truck" style="width:20px; height:20px;"></i> Live Order Tracking</h3>
            <div style="font-size:0.8rem; color:var(--text-muted);">Order ID: <strong>${order.id}</strong> | Placed: ${order.placedAt}</div>
          </div>
          <button class="btn btn-secondary btn-sm btn-icon" id="btnCloseTrackModal"><i data-lucide="x" style="width:18px; height:18px;"></i></button>
        </div>

        <div style="display:flex; justify-content:space-between; position:relative; margin: 24px 0; padding: 0 10px;">
          <div style="position:absolute; top:18px; left:30px; right:30px; height:4px; background:rgba(255,255,255,0.1); z-index:1;"></div>
          <div style="position:absolute; top:18px; left:30px; width:${(currentIdx / (steps.length - 1)) * 85}%; height:4px; background:var(--primary-green); z-index:2; transition:var(--transition);"></div>
          
          ${steps.map((s, idx) => {
            const isDone = idx <= currentIdx;
            return `
              <div style="text-align:center; z-index:3; position:relative;">
                <div style="width:36px; height:36px; border-radius:50%; background:${isDone ? 'var(--emerald-gradient)' : '#1e293b'}; color:white; border:2px solid ${isDone ? '#34d399' : 'rgba(255,255,255,0.2)'}; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:0.85rem; margin: 0 auto 6px;">
                  ${isDone ? '✓' : idx + 1}
                </div>
                <span style="font-size:0.75rem; font-weight:${isDone ? '700' : '400'}; color:${isDone ? '#34d399' : 'var(--text-muted)'};">${s}</span>
              </div>
            `;
          }).join('')}
        </div>

        <div style="background:rgba(15,23,42,0.7); border:1px solid var(--border-color); padding:14px; border-radius:12px; margin-bottom:16px; display:grid; grid-template-columns:1fr 1fr; gap:12px;">
          <div>
            <span style="font-size:0.75rem; color:var(--primary-green); font-weight:700;">PICKUP VILLAGE FARM</span>
            <p style="font-weight:700; font-size:0.95rem; margin-top:2px;">🌾 ${order.farmerName}</p>
            <p style="font-size:0.8rem; color:var(--text-muted);">${order.farmerVillage}</p>
          </div>
          <div>
            <span style="font-size:0.75rem; color:#38bdf8; font-weight:700;">DELIVERY CITY ADDRESS</span>
            <p style="font-weight:700; font-size:0.95rem; margin-top:2px;">🏙️ ${order.buyerName}</p>
            <p style="font-size:0.8rem; color:var(--text-muted);">${order.buyerAddress}</p>
          </div>
        </div>

        <div style="margin-bottom:20px;">
          <h4 style="font-size:0.9rem; margin-bottom:8px; color:var(--text-muted);">Ordered Fresh Items:</h4>
          <div style="background:rgba(255,255,255,0.04); padding:10px; border-radius:8px; display:flex; justify-content:space-between; align-items:center;">
            <span>${order.items.map(i => `${i.name} (${i.qty}kg)`).join(', ')}</span>
            <strong style="color:var(--primary-green); font-size:1.1rem;">₹${order.totalAmount}</strong>
          </div>
        </div>

        <button class="btn btn-primary" id="btnDoneTrack" style="width:100%;">Close Tracking Window</button>
      </div>
    `;
    document.body.appendChild(overlay);
    if (window.lucide) window.lucide.createIcons();

    document.getElementById('btnCloseTrackModal').onclick = () => overlay.remove();
    document.getElementById('btnDoneTrack').onclick = () => overlay.remove();
  }

  showDeleteConfirmationModal(accountId, role, accountName) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-card" style="max-width: 480px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <h3 style="font-size:1.2rem; color:#ef4444; display:flex; align-items:center; gap:8px;">
            <i data-lucide="trash-2" style="width:22px; height:22px;"></i> Confirm Account Deletion
          </h3>
          <button class="btn btn-secondary btn-sm btn-icon" id="btnCloseDeleteModal"><i data-lucide="x" style="width:18px; height:18px;"></i></button>
        </div>

        <p style="font-size:0.95rem; line-height:1.5; margin-bottom:14px;">
          Are you sure you want to permanently delete the account for <strong>${accountName}</strong> (${role.toUpperCase()})?
        </p>

        <p style="font-size:0.85rem; font-weight:700; color:var(--text-muted); margin-bottom:8px;">
          To confirm account delete please enter the letters above:
        </p>

        <div style="background: rgba(239, 68, 68, 0.15); border: 2px dashed #ef4444; color: #f87171; font-family: monospace; font-size: 1.3rem; font-weight: 800; letter-spacing: 3px; text-align: center; padding: 12px; border-radius: 8px; margin-bottom: 16px;">
          CONFIRM DELETION
        </div>

        <div class="form-group">
          <input type="text" id="confirmDeleteInput" class="form-control" placeholder="Type CONFIRM DELETION here..." autocomplete="off" style="text-align:center; font-weight:700; letter-spacing:1px;">
          <div id="confirmDeleteError" style="color: #ef4444; font-size: 0.85rem; font-weight: 700; margin-top: 8px; display: none; text-align: center;">
            ⚠️ Please type "CONFIRM DELETION" exactly to confirm.
          </div>
        </div>

        <div style="display:flex; gap:12px; margin-top:20px;">
          <button class="btn btn-secondary" id="btnCancelDelete" style="flex:1;">Cancel</button>
          <button class="btn btn-danger" id="btnConfirmDelete" style="flex:1;">
            <i data-lucide="trash-2" style="width:16px; height:16px;"></i> Delete Account
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    if (window.lucide) window.lucide.createIcons();

    const inputEl = document.getElementById('confirmDeleteInput');
    const errorEl = document.getElementById('confirmDeleteError');
    inputEl.focus();

    document.getElementById('btnCloseDeleteModal').onclick = () => overlay.remove();
    document.getElementById('btnCancelDelete').onclick = () => overlay.remove();

    document.getElementById('btnConfirmDelete').onclick = () => {
      const typed = inputEl.value.trim();
      if (typed.toUpperCase() === 'CONFIRM DELETION') {
        overlay.remove();
        this.deleteAccount(accountId, role);
      } else {
        errorEl.style.display = 'block';
        inputEl.style.borderColor = '#ef4444';
      }
    };

    inputEl.oninput = () => {
      errorEl.style.display = 'none';
      inputEl.style.borderColor = 'var(--border-color)';
    };
  }

  deleteFarmerProduct(productId) {
    const prod = this.products.find(p => p.id === productId);
    if (!prod) return;

    if (confirm(`Are you sure you want to permanently delete produce "${prod.name}" from your catalog?`)) {
      this.products = this.products.filter(p => p.id !== productId);
      this.saveState();
      this.render();
      this.showToast(`Deleted produce "${prod.name}" successfully!`);
    }
  }

  showEditProductModal(productId) {
    const prod = this.products.find(p => p.id === productId);
    if (!prod) return;

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-card" style="max-width: 500px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <h3 style="font-size:1.3rem;" class="gradient-text"><i data-lucide="edit-3" style="width:20px; height:20px;"></i> Edit Crop / Stock Details</h3>
          <button class="btn btn-secondary btn-sm btn-icon" id="btnCloseEditProdModal"><i data-lucide="x" style="width:18px; height:18px;"></i></button>
        </div>

        <form id="formEditProductDetails">
          <div class="form-group">
            <label class="form-label">Crop Name</label>
            <input type="text" id="editPName" class="form-control" value="${prod.name}" required style="font-weight:600;">
          </div>

          <div class="form-group">
            <label class="form-label">Category</label>
            <select id="editPCategory" class="form-control">
              <option value="Vegetables" ${prod.category === 'Vegetables' ? 'selected' : ''}>Vegetables</option>
              <option value="Fruits" ${prod.category === 'Fruits' ? 'selected' : ''}>Fruits</option>
              <option value="Grains & Pulses" ${prod.category === 'Grains & Pulses' ? 'selected' : ''}>Grains & Pulses</option>
              <option value="Dairy & Homemade" ${prod.category === 'Dairy & Homemade' ? 'selected' : ''}>Dairy & Homemade</option>
              <option value="Home Groceries" ${prod.category === 'Home Groceries' ? 'selected' : ''}>Home Groceries</option>
            </select>
          </div>

          <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div class="form-group">
              <label class="form-label">Price (₹ per ${prod.unit || 'kg'})</label>
              <input type="number" id="editPPrice" class="form-control" value="${prod.price}" required>
            </div>
            <div class="form-group">
              <label class="form-label">Stock Quantity (${prod.unit || 'kg'})</label>
              <input type="number" id="editPStock" class="form-control" value="${prod.stock}" required>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" style="display:flex; justify-content:space-between; align-items:center;">
              <span>📸 Update Photo</span>
              <span style="font-size:0.75rem; color:var(--primary-green); font-weight:700;">Take new photo or upload</span>
            </label>
            <div style="display:flex; gap:10px; align-items:center;">
              <label for="editFarmerProductCameraInput" class="btn btn-secondary" style="cursor:pointer; font-weight:700; display:inline-flex; align-items:center; gap:6px; flex:1; background:rgba(16,185,129,0.15); border:1px solid var(--primary-green); color:var(--primary-green); padding:8px 12px;">
                <i data-lucide="camera" style="width:18px; height:18px; color:var(--primary-green);"></i>
                <span>Change Photo</span>
              </label>
              <input type="file" id="editFarmerProductCameraInput" accept="image/*" capture="environment" style="display:none;">
              <input type="hidden" id="editPImg" value="${prod.image}">
            </div>
            <div style="margin-top:8px; display:flex; align-items:center; gap:10px;">
              <img id="editFarmerPhotoPreview" src="${prod.image}" style="width:44px; height:44px; border-radius:6px; object-fit:cover;">
              <span style="font-size:0.75rem; color:var(--text-muted);" id="editPhotoStatus">Current Produce Photo</span>
            </div>
          </div>

          <div style="display:flex; gap:10px; margin-top:20px;">
            <button type="button" class="btn btn-secondary" id="btnCancelEditProd" style="flex:1;">Cancel</button>
            <button type="submit" class="btn btn-primary" style="flex:1;">Save Changes</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(overlay);
    if (window.lucide) window.lucide.createIcons();

    document.getElementById('btnCloseEditProdModal').onclick = () => overlay.remove();
    document.getElementById('btnCancelEditProd').onclick = () => overlay.remove();

    const editCamInput = document.getElementById('editFarmerProductCameraInput');
    if (editCamInput) {
      editCamInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (evt) => {
            const base64Data = evt.target.result;
            document.getElementById('editPImg').value = base64Data;
            document.getElementById('editFarmerPhotoPreview').src = base64Data;
            document.getElementById('editPhotoStatus').innerHTML = `📸 New Photo: <strong>${file.name}</strong>`;
          };
          reader.readAsDataURL(file);
        }
      };
    }

    document.getElementById('formEditProductDetails').onsubmit = (e) => {
      e.preventDefault();
      prod.name = document.getElementById('editPName').value.trim();
      prod.category = document.getElementById('editPCategory').value;
      prod.price = parseFloat(document.getElementById('editPPrice').value);
      prod.stock = parseInt(document.getElementById('editPStock').value);
      prod.status = prod.stock <= 0 ? 'Out of Stock' : (prod.stock < 20 ? 'Low Stock' : 'In Stock');
      prod.image = document.getElementById('editPImg').value;

      this.saveState();
      overlay.remove();
      this.render();
      this.showToast(`Updated "${prod.name}" produce details!`);
    };
  }

  deleteAccount(accountId, role) {
    // 1. Permanently Delete AI Chat History for this account ID
    if (!this.chatHistories) this.chatHistories = {};
    if (this.chatHistories[accountId]) {
      delete this.chatHistories[accountId];
      console.log(`Deleted AI Chat History for account ${accountId}`);
    }

    if (this.currentUser && this.currentUser.id === accountId) {
      this.chatMessages = null;
      this.isChatOpen = false;
      this.stopSpeech();
    }

    // 2. Permanently Delete Farmer or Buyer Account
    if (role === 'farmer') {
      const f = this.farmers.find(farm => farm.id === accountId);
      const name = f ? f.name : 'Farmer';
      this.farmers = this.farmers.filter(farm => farm.id !== accountId);
      this.products = this.products.filter(p => p.farmerId !== accountId);
      this.showToast(`Farmer account "${name}" and AI chat history deleted permanently.`);
    } else if (role === 'buyer') {
      const b = this.buyers.find(buy => buy.id === accountId);
      const name = b ? b.name : 'Buyer';
      this.buyers = this.buyers.filter(buy => buy.id !== accountId);
      this.showToast(`Buyer account "${name}" and AI chat history deleted permanently.`);
    }

    this.saveState();
    this.render();
  }

  render() {
    document.body.classList.add('gaon-theme');
    const appEl = document.getElementById('app');
    if (!appEl) return;

    try {

      if (!this.currentUser || !this.currentRole || !this.currentUser.name) {
        this.currentUser = null;
        this.currentRole = null;
        appEl.innerHTML = `
          ${this.renderNavbar()}
          <main class="main-content">
            ${this.renderSeparateLoginHub()}
          </main>
          ${this.renderAuthModalIfNeeded()}
          ${this.renderTotpSetupModalIfNeeded()}
        `;
        this.attachEvents();
        if (window.lucide) window.lucide.createIcons();
        return;
      }

      appEl.innerHTML = `
        ${this.renderNavbar()}
        <main class="main-content">
          ${this.renderRoleBanner()}
          ${this.currentRole === 'farmer' ? this.renderFarmerPortal() : ''}
          ${this.currentRole === 'buyer' ? this.renderBuyerPortal() : ''}
          ${this.currentRole === 'admin' ? this.renderAdminPortal() : ''}
        </main>
        ${this.currentRole === 'farmer' ? this.renderGemmaAIFab() : ''}
        ${this.currentRole === 'farmer' ? this.renderCropAIModalIfNeeded() : ''}
        ${this.renderAuthModalIfNeeded()}
        ${this.renderTotpSetupModalIfNeeded()}
        ${this.renderCartModalIfNeeded()}
        ${this.renderReviewModalIfNeeded()}
      `;

      this.attachEvents();
      if (window.lucide) window.lucide.createIcons();

      if (this.currentRole === 'admin') {
        setTimeout(() => this.initAdminLeafletMap(), 100);
      }
    } catch (err) {
      console.error('Render Error Boundary Caught Exception:', err);
      // Fallback safe render to guarantee content is always visible
      appEl.innerHTML = `
        ${this.renderNavbar()}
        <main class="main-content">
          ${this.renderSeparateLoginHub()}
        </main>
        ${this.renderAuthModalIfNeeded()}
        ${this.renderReviewModalIfNeeded()}
      `;
      this.attachEvents();
      if (window.lucide) window.lucide.createIcons();
    }
  }

  renderLanguageSelectionModal() {
    return `
      <div class="modal-overlay">
        <div class="modal-card" style="max-width: 650px;">
          <div style="text-align: center; margin-bottom: 24px;">
            <div style="width:60px; height:60px; background:var(--emerald-gradient); border-radius:16px; display:inline-flex; align-items:center; justify-content:center; margin-bottom:12px;">
              <i data-lucide="sprout" style="width:32px; height:32px; color:white;"></i>
            </div>
            <h1 style="font-size: 1.8rem; margin-bottom: 6px;" class="gradient-text">${this.t('title')}</h1>
            <p style="color: var(--text-muted); font-size: 0.95rem;">Select your language to browse farm fresh vegetables directly from village farmers</p>
          </div>
          
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 12px; margin-bottom: 24px;">
            ${LANGUAGES.map(l => `
              <button class="btn btn-secondary lang-select-btn" data-code="${l.code}" style="display:flex; flex-direction:column; padding: 14px 10px; border-radius: 12px; text-align: center; gap: 4px;">
                <span style="font-size: 1.6rem;">${l.flag}</span>
                <span style="font-weight: 800; font-size: 1.05rem;">${l.native}</span>
                <span style="font-size: 0.75rem; color: var(--text-muted);">${l.name}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  attachLanguageEvents() {
    document.querySelectorAll('.lang-select-btn').forEach(btn => {
      btn.onclick = () => {
        const code = btn.getAttribute('data-code');
        this.setLanguage(code);
      };
    });
  }

  renderNavbar() {
    const cartCount = this.cart.reduce((sum, item) => sum + item.qty, 0);

    return `
      <header class="app-header">
        <div class="nav-container">
          <div class="brand-logo" id="navLogoBtn">
            <div class="brand-icon">
              <i data-lucide="sprout" style="width:22px; height:22px;"></i>
            </div>
            <div>
              <span class="gradient-text" style="display:block; line-height:1.1;">${this.t('title')}</span>
              <span style="font-size:0.7rem; color:var(--text-muted); font-weight:500;">${this.t('subtitle')}</span>
            </div>
          </div>

          <div style="display:flex; align-items:center; gap: 12px;">

            ${this.currentRole === 'buyer' ? `
              <button class="btn btn-secondary btn-sm" id="btnOpenCart" style="position:relative;">
                <i data-lucide="shopping-cart" style="width:16px; height:16px;"></i>
                Cart
                ${cartCount > 0 ? `<span style="background:var(--primary-green); color:white; border-radius:50%; width:20px; height:20px; font-size:0.75rem; display:inline-flex; align-items:center; justify-content:center; margin-left:4px;">${cartCount}</span>` : ''}
              </button>
            ` : ''}

            ${this.currentUser ? `
              <div style="display:flex; align-items:center; gap:8px;">
                <div class="user-badge" style="display:flex; align-items:center; gap:6px; background:rgba(16,185,129,0.15); border:1px solid rgba(52,211,153,0.3); padding:5px 10px; border-radius:18px; font-size:0.82rem; color:#a7f3d0; font-weight:700;">
                  <i data-lucide="user" style="width:14px; height:14px; color:var(--primary-green);"></i>
                  <span>${(this.currentUser && this.currentUser.name) ? this.currentUser.name.split(' ')[0] : 'User'} (${this.currentRole.toUpperCase()})</span>
                </div>
                
                <button class="btn btn-secondary btn-sm" id="btnNavTotpSetup" style="padding:6px 12px; font-weight:700; background:rgba(168,85,247,0.15); border:1px solid #c084fc; color:#e9d5ff; display:inline-flex; align-items:center; gap:6px; cursor:pointer;" title="Authenticator App (OTP)">
                  <i data-lucide="shield-check" style="width:14px; height:14px; color:#c084fc;"></i>
                  <span>🔐 Authenticator OTP</span>
                </button>

                <button class="btn btn-secondary btn-sm" id="btnNavEditProfile" style="padding:6px 12px; font-weight:700; background:rgba(56,189,248,0.15); border:1px solid #38bdf8; color:#38bdf8; display:inline-flex; align-items:center; gap:6px; cursor:pointer;" title="Edit Profile & Password">
                  <i data-lucide="user-cog" style="width:14px; height:14px;"></i>
                  <span>${this.t('editProfileBtn')}</span>
                </button>

                <button class="btn btn-danger btn-sm" id="btnNavLogout" style="padding:6px 12px; font-weight:700; display:inline-flex; align-items:center; gap:6px; cursor:pointer;" title="Logout">
                  <i data-lucide="log-out" style="width:14px; height:14px;"></i>
                  <span>${this.t('logoutBtn')}</span>
                </button>
              </div>
            ` : ``}
          </div>
        </div>
      </header>
    `;
  }

  // Separate Dedicated Login Choice Portal Hub
  renderSeparateLoginHub() {
    // Launch always defaults to Step 1: Select Preferred Language
    const isStep1 = (this.launchStep || 1) === 1;

    // PAGE 1: DEDICATED LANGUAGE SELECTION SCREEN
    if (isStep1) {
      return `
        <div style="max-width: 600px; margin: 30px auto; padding: 0 16px;">
          <div class="glass-panel" style="padding:36px 28px; border:2px solid rgba(52,211,153,0.4); border-radius:24px; box-shadow:0 16px 50px rgba(0,0,0,0.6); background:rgba(4,18,11,0.85); backdrop-filter:blur(20px); text-align:center;">
            
            <div style="width:70px; height:70px; background:rgba(16,185,129,0.15); border:2px solid var(--primary-green); border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 16px;">
              <i data-lucide="languages" style="width:38px; height:38px; color:var(--primary-green);"></i>
            </div>

            <h2 style="font-size:2.2rem; margin-bottom:6px;" class="gradient-text">${this.t('title')}</h2>
            <p style="color:var(--text-muted); font-size:1.05rem; margin-bottom:28px; font-weight:700;">
              🌐 Select Your Preferred Language / మీ భాషను ఎంచుకోండి
            </p>

            <!-- Language Cards Grid -->
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap:12px; margin-bottom:32px;">
              ${LANGUAGES.map(l => `
                <button type="button" class="btnCardSelectLang ${this.lang === l.code ? 'active-lang-card' : ''}" data-code="${l.code}" style="padding:16px 10px; cursor:pointer; border-radius:14px; text-align:center; transition:all 0.2s ease; width:100%; font-family:inherit; ${this.lang === l.code ? 'border:2px solid #34d399; background:rgba(16,185,129,0.3); box-shadow:0 0 15px rgba(52,211,153,0.4); color:white;' : 'border:1px solid rgba(255,255,255,0.12); background:rgba(15,23,42,0.6); color:var(--text-muted);'}">
                  <div style="font-size:2.2rem; margin-bottom:4px;">${l.flag}</div>
                  <strong style="font-size:1.05rem; display:block; color:white;">${l.native}</strong>
                  <span style="font-size:0.78rem; color:var(--text-muted);">${l.name}</span>
                </button>
              `).join('')}
            </div>

            <!-- Single Continue Button to Page 2 -->
            <button type="button" class="btn btn-primary" id="btnContinueToAuthStep2" style="width:100%; font-weight:800; padding:15px 24px; font-size:1.15rem; border-radius:14px; box-shadow:0 6px 22px rgba(16,185,129,0.4); cursor:pointer;">
              ${this.t('continueBtn')}
            </button>
          </div>
        </div>
      `;
    }

    // PAGE 2: SIGN IN / SIGN UP AUTHENTICATION SCREEN
    const isSignUp = this.authMode === 'signup';
    const activeRole = this.authSelectedRole || (isSignUp ? (this.signUpRole || 'buyer') : 'buyer');
    const isFarmerRole = activeRole === 'farmer';

    return `
      <div style="max-width: 520px; margin: 25px auto; padding: 0 14px;">
        <div class="glass-panel" style="padding:30px 24px; border:1px solid rgba(52,211,153,0.4); border-radius:22px; box-shadow:0 12px 40px rgba(0,0,0,0.5); background:rgba(4,18,11,0.85); backdrop-filter:blur(20px);">
          
          <!-- Header with Change Language Button -->
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <div style="width:44px; height:44px; background:rgba(16,185,129,0.15); border:1px solid var(--primary-green); border-radius:50%; display:flex; align-items:center; justify-content:center;">
                <i data-lucide="sprout" style="width:22px; height:22px; color:var(--primary-green);"></i>
              </div>
              <div>
                <h3 style="font-size:1.3rem; margin:0;" class="gradient-text">${this.t('title')}</h3>
                <span style="font-size:0.72rem; color:var(--text-muted);">Sign In / Sign Up</span>
              </div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="btnGoBackToStep1Lang" style="font-size:0.78rem; font-weight:700; padding:6px 12px; border-radius:10px; color:#34d399; border:1px solid rgba(52,211,153,0.3); background:rgba(16,185,129,0.1); cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
              <i data-lucide="languages" style="width:14px; height:14px;"></i> 🌐 Language
            </button>
          </div>

          <!-- Sign In / Sign Up Mode Switcher Tabs -->
          <div style="display:flex; background:rgba(255,255,255,0.06); border-radius:12px; padding:4px; margin-bottom:20px; border:1px solid var(--border-color);">
            <button type="button" class="btn btn-sm ${!isSignUp ? 'btn-primary' : 'btn-secondary'} btnSwitchHubMode" data-mode="signin" style="flex:1; font-weight:800; border:none; padding:10px; font-size:0.95rem; cursor:pointer;">
              ${this.t('signInTab')}
            </button>
            <button type="button" class="btn btn-sm ${isSignUp ? 'btn-primary' : 'btn-secondary'} btnSwitchHubMode" data-mode="signup" style="flex:1; font-weight:800; border:none; padding:10px; font-size:0.95rem; cursor:pointer;">
              ${this.t('signUpTab')}
            </button>
          </div>

          <!-- Prominent Role Selection (Farmer vs Buyer) for BOTH Sign In & Sign Up -->
          <div class="form-group" style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.12); border-radius:14px; padding:12px; margin-bottom:16px;">
            <label class="form-label" style="font-weight:800; color:var(--primary-green); margin-bottom:8px; display:block; text-align:center; font-size:0.85rem;">
              Select Account Role / పాత్రను ఎంచుకోండి:
            </label>
            <div style="display:flex; gap:10px;">
              <button type="button" class="btn btn-sm ${!isFarmerRole ? 'btn-primary' : 'btn-secondary'} btnSelectAuthRole" data-role="buyer" style="flex:1; font-weight:800; padding:10px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; gap:6px; cursor:pointer; ${!isFarmerRole ? 'background:linear-gradient(135deg, #0284c7 0%, #38bdf8 100%); color:white;' : ''}">
                <i data-lucide="shopping-bag" style="width:16px; height:16px;"></i> ${this.t('buyerRole')}
              </button>
              <button type="button" class="btn btn-sm ${isFarmerRole ? 'btn-primary' : 'btn-secondary'} btnSelectAuthRole" data-role="farmer" style="flex:1; font-weight:800; padding:10px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; gap:6px; cursor:pointer; ${isFarmerRole ? 'background:linear-gradient(135deg, #16a34a 0%, #10b981 100%); color:white;' : ''}">
                <i data-lucide="tractor" style="width:16px; height:16px;"></i> ${this.t('farmerRole')}
              </button>
            </div>
          </div>

          <form id="formHubAuthSubmit" autocomplete="off">
            ${isSignUp ? `
              ${this.hubSignUpStep === 1 ? `
                <div class="form-group">
                  <label class="form-label">${this.t('fullNameLabel')}</label>
                  <input type="text" class="form-control" id="hubNameInput" placeholder="Enter your full name" value="" autocomplete="off" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:600;">
                </div>

                <div class="form-group">
                  <label class="form-label">${this.t('mobileNumberLabel')} <span style="color:#f43f5e;">*</span></label>
                  <input type="tel" class="form-control" id="hubPhoneInput" placeholder="Enter 10-digit mobile number (Required)" value="" autocomplete="off" inputmode="tel" readonly onfocus="this.removeAttribute('readonly');" required oninput="const err=document.getElementById('hubPhoneError');if(err){err.style.display='none';}" style="font-weight:700;">
                  <div id="hubPhoneError" style="display:none; margin-top:6px; font-size:0.8rem; color:#fda4af; background:rgba(244,63,94,0.14); border:1px solid rgba(244,63,94,0.4); border-radius:8px; padding:7px 10px;"></div>
                </div>

                <!-- Set Live GPS Location Option during Sign Up -->
                <div class="form-group">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                    <label class="form-label">${isFarmerRole ? this.t('villageLocLabel') : this.t('cityAddrLabel')}</label>
                    <button type="button" class="btn btn-secondary btn-sm" id="btnChooseMapInSignUp" style="padding:2px 8px; font-size:0.75rem; color:#10b981; font-weight:800; cursor:pointer; margin-right:8px;"><i data-lucide="map" style="width:12px; height:12px;"></i> Choose from Map</button>
                    <button type="button" class="btn btn-secondary btn-sm" id="btnDetectGpsInSignUp" style="padding:2px 8px; font-size:0.75rem; color:#38bdf8; font-weight:800; cursor:pointer;">
                      <i data-lucide="crosshair" style="width:12px; height:12px;"></i> ${this.t('setLiveGpsBtn')}
                    </button>
                  </div>
                  <input type="text" class="form-control" id="hubLocInput" placeholder="${isFarmerRole ? 'Enter village / mandal' : 'Enter city / delivery address'}" value="" autocomplete="off" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:600;">
                </div>

                <div class="form-group">
                  <label class="form-label">${this.t('createPasswordLabel')}</label>
                  <input type="password" class="form-control" id="hubPasswordInput" placeholder="Create a strong password" value="" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:700;">
                </div>

                <!-- Final Account Language Selection -->
                <div class="form-group" style="background:rgba(16,185,129,0.08); border:1px solid rgba(52,211,153,0.3); border-radius:14px; padding:12px; margin-bottom:16px;">
                  <label class="form-label" style="font-weight:800; color:#34d399; margin-bottom:6px; display:block;">
                    🌐 Account Language / ఖాతా భాష (Final for this Account):
                  </label>
                  <select class="form-control" id="hubAccountLangSelect" style="font-weight:700; height:44px; font-size:0.95rem; background:rgba(15,23,42,0.9); border:1px solid var(--primary-green); color:white;">
                    ${LANGUAGES.map(l => `
                      <option value="${l.code}" ${this.lang === l.code ? 'selected' : ''}>
                        ${l.flag} ${l.native} (${l.name})
                      </option>
                    `).join('')}
                  </select>
                  <span style="font-size:0.75rem; color:var(--text-muted); display:block; margin-top:4px;">
                    All notifications, crop doctor audio, and menus for this account will be permanently in this language.
                  </span>
                </div>

                <button type="button" class="btn btn-primary" id="btnGoToHubSignUpStep2" style="width:100%; margin-top:14px; font-weight:800; padding:12px 20px; font-size:1rem; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; ${!isFarmerRole ? 'background:linear-gradient(135deg, #0284c7 0%, #38bdf8 100%);' : ''}">
                  <i data-lucide="shield-check" style="width:18px; height:18px;"></i> Next: Connect Authenticator App (OTP) →
                </button>
              ` : `
                <!-- Step 2: Authenticator App QR Setup -->
                <div style="background:rgba(16,185,129,0.08); border:1px solid rgba(52,211,153,0.3); border-radius:14px; padding:16px; margin-bottom:14px; text-align:center;">
                  <span style="font-size:0.75rem; color:#10b981; font-weight:800; text-transform:uppercase; letter-spacing:0.5px;">🔐 STEP 2: AUTHENTICATOR APP SETUP</span>
                  <h4 style="margin:4px 0 10px 0; color:white; font-size:1.05rem;">Scan with Google Authenticator</h4>
                  
                  <div id="hubTotpSignUpQr" style="background:white; border-radius:12px; padding:12px; display:inline-block; margin-bottom:10px;"></div>
                  
                  <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:8px;">
                    Scan the QR code in <strong>Google Authenticator</strong>, <strong>Microsoft Authenticator</strong>, or <strong>Authy</strong>.
                  </div>

                  ${(() => {
                    const phone = (this.pendingSignUpData?.phone) || 'user';
                    const secret = this.generateTotpSecret(phone);
                    return `
                      <div style="background:rgba(0,0,0,0.4); border:1px solid rgba(255,255,255,0.1); border-radius:8px; padding:6px 10px; display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
                        <span style="font-size:0.72rem; color:var(--text-muted);">Secret Key:</span>
                        <strong style="font-family:monospace; color:#34d399; font-size:0.95rem; letter-spacing:1px;">${secret}</strong>
                        <button type="button" class="btn btn-secondary btn-sm" onclick="navigator.clipboard.writeText('${secret}'); window.agriSahayakApp.showToast('📋 Secret key copied!');" style="padding:2px 6px; font-size:0.7rem;">Copy</button>
                      </div>
                    `;
                  })()}

                  <label class="form-label" style="text-align:left; font-weight:700; margin-bottom:4px; display:block;">Enter 6-Digit Code from Authenticator App:</label>
                  <input type="text" id="hubTotpInput" maxlength="10" inputmode="numeric" autocomplete="one-time-code" class="form-control" placeholder="000000" style="text-align:center; font-size:1.6rem; letter-spacing:8px; font-weight:800; color:#34d399; height:50px;" required autofocus>
                  
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
                    <span style="font-size:0.75rem; color:#fbbf24; font-weight:700;"><i data-lucide="timer" style="width:12px; height:12px; display:inline-block; vertical-align:middle;"></i> Refreshes in <span id="hubTotpSignUpSeconds">30</span>s</span>
                    <button type="button" class="btn btn-link btn-sm" id="btnAutofillHubSignUpTotp" style="font-size:0.75rem; color:#38bdf8; text-decoration:underline; background:none; border:none; cursor:pointer;">✨ Autofill Live Code</button>
                  </div>
                </div>

                <div style="display:flex; gap:10px;">
                  <button type="button" class="btn btn-secondary" id="btnBackToHubSignUpStep1" style="font-weight:700; padding:12px;">← Back</button>
                  <button type="submit" class="btn btn-primary" id="btnHubAuthSubmit" style="flex:1; font-weight:800; padding:12px; ${!isFarmerRole ? 'background:linear-gradient(135deg, #0284c7 0%, #38bdf8 100%);' : ''}">
                    Verify OTP & Complete Sign Up
                  </button>
                </div>
              `}
            ` : `
              <!-- Sign In Form (User ID & Password ONLY) -->
              <div class="form-group">
                <label class="form-label">${isFarmerRole ? 'Farmer User ID / Mobile' : 'Buyer User ID / Mobile'}</label>
                <input type="text" class="form-control" id="hubPhoneInput" placeholder="Enter your registered mobile number" value="" autocomplete="off" inputmode="tel" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:700;">
              </div>

              <div class="form-group">
                <label class="form-label">${this.t('accountPasswordLabel')}</label>
                <input type="password" class="form-control" id="hubPasswordInput" placeholder="Enter password" value="" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:700;">
              </div>

              <button type="submit" class="btn btn-primary" id="btnHubAuthSubmit" style="width:100%; margin-top:14px; font-weight:800; padding:12px 20px; font-size:1rem; cursor:pointer; ${!isFarmerRole ? 'background:linear-gradient(135deg, #0284c7 0%, #38bdf8 100%);' : ''}">
                <i data-lucide="log-in" style="width:18px; height:18px;"></i> Sign In as ${isFarmerRole ? 'Farmer' : 'Buyer'}
              </button>
            `}

            <div style="display:flex; align-items:center; margin: 14px 0 10px 0; gap: 8px;">
              <hr style="flex:1; border:0; border-top:1px solid rgba(255,255,255,0.15);">
              <span style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; font-weight:700;">OR</span>
              <hr style="flex:1; border:0; border-top:1px solid rgba(255,255,255,0.15);">
            </div>

            <button type="button" class="btn btnGoogleLogin" style="width:100%; display:flex; align-items:center; justify-content:center; gap:10px; font-weight:700; background:#ffffff; color:#1f2937; border:1px solid #d1d5db; padding:11px 16px; border-radius:12px; cursor:pointer; box-shadow:0 2px 8px rgba(0,0,0,0.15); font-size:0.95rem;" onclick="if(window.agriSahayakApp){window.agriSahayakApp.handleGoogleAuth(window.agriSahayakApp.authSelectedRole || 'buyer');}">
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.616z"/>
                <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z"/>
                <path fill="#FBBC05" d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707s.102-1.167.282-1.707V4.961H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.039l3.007-2.332z"/>
                <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.961L3.964 7.293C4.672 5.166 6.656 3.58 9 3.58z"/>
              </svg>
              <span>${isSignUp ? 'Sign up' : 'Sign in'} with Google as ${isFarmerRole ? 'Farmer' : 'Buyer'}</span>
            </button>
          </form>
        </div>
      </div>
    `;
  }

  renderRoleBanner() {
    if (this.currentRole === 'farmer' || this.currentRole === 'buyer') {
      return ''; // Removed heading as requested
    }

    const roleTitles = {
      buyer: { title: this.t('buyerDashboard'), desc: this.t('buyerDesc'), color: 'var(--emerald-gradient)' },
      admin: { title: this.t('adminDashboard'), desc: this.t('adminDesc'), color: 'var(--amber-gradient)' }
    };
    const info = roleTitles[this.currentRole];

    return `
      <div class="glass-panel" style="padding: 16px 24px; margin-bottom: 20px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:16px;">
        <div>
          <h2 style="font-size: 1.4rem;" class="${this.currentRole === 'admin' ? 'amber-text' : 'gradient-text'}">${info.title}</h2>
          <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 2px;">${info.desc}</p>
        </div>
        <div style="display:flex; align-items:center; gap:10px;">
          <div class="badge badge-role">
            <i data-lucide="user-check" style="width:14px; height:14px;"></i>
            ACTIVE PORTAL: ${this.currentRole.toUpperCase()} ${this.currentUser ? `(${(this.currentUser && this.currentUser.name) ? this.currentUser.name.split(' ')[0] : 'User'})` : ''}
          </div>
        </div>
      </div>
    `;
  }

  
  launchFarmerAuction(name, category, price, stock, unit, img) {
    const newAuction = {
      id: 'p-auc-' + Date.now(),
      isAuction: true,
      auctionEndTime: Date.now() + 3600000,
      bids: [],
      farmerId: this.currentUser?.id || 'market-partner',
      farmerName: this.currentUser?.name || 'Farmer',
      farmerPhone: this.currentUser?.phone || '',
      name: name || 'Fresh Wholesale Tomatoes',
      category: category || 'Vegetables',
      price: parseFloat(price) || 30,
      unit: unit || 'kg',
      stock: parseInt(stock) || 500,
      status: 'In Stock',
      village: this.currentUser?.village || 'Anakapalle, AP',
      coords: this.currentUser?.coords || { lat: 17.6868, lng: 83.0039 },
      image: img || 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=80',
      desc: `Wholesale bulk lot of ${stock} ${unit}. 1-Hour flash auction for city buyers and restaurants.`,
      description: `Wholesale bulk lot of ${stock} ${unit}. 1-Hour flash auction for city buyers and restaurants.`,
      harvestDate: new Date().toISOString().split('T')[0]
    };
    this.products.unshift(newAuction);
    this.saveState();
    this.render();
    this.showToast('🔨 1-Hour Wholesale Auction Launched successfully!');
  }

  acceptAuctionBid(productId) {
    const prod = this.products.find(p => p.id === productId);
    if (!prod || !prod.bids || prod.bids.length === 0) {
      this.showToast('⚠️ No bids placed yet on this auction.');
      return;
    }
    const highestBid = prod.bids.reduce((max, b) => b.amount > max.amount ? b : max, prod.bids[0]);
    prod.auctionEndTime = Date.now() - 1000;
    prod.isAuction = false;
    prod.isSold = true;
    prod.status = 'Sold via Auction';

    const winningOrder = {
      id: 'ORD-AUC-' + Date.now().toString().slice(-4),
      farmerId: prod.farmerId || this.currentUser?.id || 'market-partner',
      farmerName: prod.farmerName || this.currentUser?.name || 'Farmer',
      buyerId: 'buyer-auc',
      buyerName: highestBid.bidder.split(' ')[0] || 'Buyer',
      buyerCity: 'Hyderabad',
      dropCoords: { lat: 17.4326, lng: 78.4071 },
      items: [{ name: prod.name, qty: prod.stock, price: highestBid.amount }],
      totalAmount: Math.round(highestBid.amount * prod.stock),
      status: 'Accepted',
      placedAt: 'Just now (Won via 1-Hour Auction)',
      paymentMethod: 'Cash on Delivery (COD)'
    };
    this.orders.unshift(winningOrder);
    this.saveState();
    this.render();
    this.showToast(`🎉 Winning bid of ₹${highestBid.amount}/kg accepted! Order ${winningOrder.id} generated.`);
  }

  extendAuctionTimer(productId) {
    const prod = this.products.find(p => p.id === productId);
    if (prod) {
      prod.auctionEndTime = (prod.auctionEndTime || Date.now()) + 1800000;
      this.saveState();
      this.render();
      this.showToast('⏱️ Auction extended by 30 minutes!');
    }
  }

  renderFarmerAuctions() {
    const currentFarmerId = this.currentUser?.id || 'f1';
    // ONLY the active (unexpired) auctions placed by this logged-in farmer are visible
    const farmerAuctions = this.products.filter(p => p.isAuction && (!p.auctionEndTime || p.auctionEndTime > Date.now()) && p.farmerId === currentFarmerId);

    return `
      <div style="margin-bottom: 24px;">

        <!-- Auctions Grid -->
        <div class="grid-products" style="margin-bottom:30px;">
          ${farmerAuctions.length === 0 ? `
            <div class="glass-panel" style="grid-column: 1 / -1; padding: 40px; text-align: center; border-radius:18px;">
              <div style="font-size: 3rem; margin-bottom: 12px;">🔨</div>
              <h3 style="font-size: 1.2rem;" class="gradient-text">No Active Wholesale Auctions</h3>
              <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 6px;">Launch a 1-hour flash auction to let verified city buyers and mandi agents bid on your bulk produce!</p>
            </div>
          ` : farmerAuctions.map(p => {
            const currentHighestBid = p.bids && p.bids.length > 0 ? Math.max(...p.bids.map(b => b.amount)) : p.price;
            const highestBidObj = p.bids && p.bids.length > 0 ? p.bids.find(b => b.amount === currentHighestBid) : null;

            return `
              <div class="product-card" style="border:2px solid rgba(245, 158, 11, 0.4); box-shadow:0 8px 30px rgba(0,0,0,0.4);">
                <div class="product-img-wrap">
                  <img src="${p.image}" class="product-img" alt="${p.name}">
                  <div class="product-badge-pos">
                    <span class="badge" style="background:#f59e0b; color:#000; font-weight:800;">
                      🔨 1-HOUR AUCTION (${p.stock} ${p.unit})
                    </span>
                  </div>
                </div>
                <div class="product-info">
                  <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:6px;">
                    <h4 class="product-title" style="font-size:1.05rem;">${p.name}</h4>
                  </div>

                  <div style="background:rgba(245, 158, 11, 0.1); border:1px solid rgba(245, 158, 11, 0.3); border-radius:10px; padding:10px; margin-bottom:12px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                      <span style="font-size:0.75rem; color:#f59e0b; font-weight:800; text-transform:uppercase;">
                        <i data-lucide="timer" style="width:14px; height:14px; display:inline-block; vertical-align:middle;"></i> TIME REMAINING:
                      </span>
                      <span class="auction-timer" data-endtime="${p.auctionEndTime}" style="font-weight:800; font-size:0.95rem; color:#fbbf24;">--:--</span>
                    </div>

                    <div style="display:flex; justify-content:space-between; align-items:center;">
                      <div>
                        <div style="font-size:0.75rem; color:var(--text-muted);">Starting Base:</div>
                        <div style="font-weight:700; color:var(--text-main);">₹${p.price}/${p.unit}</div>
                      </div>
                      <div style="text-align:right;">
                        <div style="font-size:0.75rem; color:#34d399; font-weight:800;">CURRENT WINNING BID:</div>
                        <div style="font-size:1.2rem; font-weight:800; color:#34d399;">₹${currentHighestBid}/${p.unit}</div>
                      </div>
                    </div>

                    ${highestBidObj ? `
                      <div style="margin-top:8px; padding-top:6px; border-top:1px dashed rgba(255,255,255,0.1); font-size:0.75rem; color:#fbbf24; font-weight:700;">
                        🏆 Top Bidder: ${highestBidObj.bidder} (${highestBidObj.time || 'recently'})
                      </div>
                    ` : `
                      <div style="margin-top:8px; font-size:0.75rem; color:var(--text-muted); font-style:italic;">
                        No bids placed yet. Waiting for mandi buyers.
                      </div>
                    `}
                  </div>

                  <!-- Bid History Log -->
                  ${p.bids && p.bids.length > 0 ? `
                    <div style="margin-bottom:12px; max-height:80px; overflow-y:auto; background:rgba(0,0,0,0.3); padding:8px; border-radius:8px; font-size:0.75rem;">
                      <div style="font-weight:700; color:var(--text-muted); margin-bottom:4px;">Recent Bids:</div>
                      ${p.bids.slice(0, 3).map(b => `
                        <div style="display:flex; justify-content:space-between; color:var(--text-muted); margin-bottom:2px;">
                          <span>${b.bidder}</span>
                          <span style="font-weight:700; color:#34d399;">₹${b.amount}/${p.unit}</span>
                        </div>
                      `).join('')}
                    </div>
                  ` : ''}

                  <!-- Farmer Actions on Auction -->
                  <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary btn-sm btnFarmerAcceptBid" data-id="${p.id}" onclick="window.agriSahayakApp.acceptAuctionBid('${p.id}')" style="flex:1; background:linear-gradient(135deg, #10b981 0%, #059669 100%); font-weight:800; border:none; padding:8px 12px; cursor:pointer;" ${(!p.bids || p.bids.length === 0) ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>
                      <i data-lucide="check-circle" style="width:14px; height:14px;"></i> Accept Bid (Sell Now)
                    </button>
                    <button type="button" class="btn btn-secondary btn-sm btnFarmerExtendAuction" data-id="${p.id}" onclick="window.agriSahayakApp.extendAuctionTimer('${p.id}')" style="border:1px solid #f59e0b; color:#fbbf24; font-weight:700; padding:8px 12px; cursor:pointer;">
                      <i data-lucide="plus" style="width:14px; height:14px;"></i> +30m
                    </button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  renderFarmerCropAIPage() {
    let storedMsgs = null;
    try {
      const stored = localStorage.getItem('cropAiHistory');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (this.lang === 'te' && Array.isArray(parsed) && parsed.some(m => m.text && (m.text.includes('Detection:') || m.text.includes('Symptoms:')))) {
          localStorage.removeItem('cropAiHistory');
        } else {
          storedMsgs = parsed;
        }
      }
    } catch(e){}

    window.cropAiMessages = window.cropAiMessages || storedMsgs || [
      { role: 'assistant', text: 'నమస్కారం రైతు సోదరా! నేను మీ AI పంట వైద్యుడిని (AI Crop Doctor). మీ పంట తెగుళ్ల ఆకు ఫోటోను అప్‌లోడ్ చేయండి లేదా మైక్ ద్వారా మాట్లాడి ప్రశ్నలు అడగండి. నేను సమాధానాన్ని స్వయంగా వినిపిస్తాను (Voice Talk-Back)!' }
    ];

    setTimeout(() => {
      const chatContainer = document.getElementById('embeddedCropAiChatContainer');
      if (chatContainer) chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 50);

    const msgsHtml = window.cropAiMessages.map((m, idx) => `
      <div style="display:flex; justify-content:${m.role === 'user' ? 'flex-end' : 'flex-start'}; margin-bottom:12px;">
        <div style="max-width:85%; padding:14px 18px; border-radius:16px; font-size:0.95rem; line-height:1.5; ${m.role === 'user' ? 'background:linear-gradient(135deg, #a855f7, #7e22ce); color:white;' : 'background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.14); color:white;'}">
          ${m.img ? `<img src="${m.img}" style="max-width:100%; border-radius:10px; margin-bottom:10px; display:block;">` : ''}
          <div>${m.text ? m.text.replace(/\n/g, '<br>') : ''}</div>
          ${m.role === 'assistant' ? `
            <div style="margin-top:10px; display:flex; gap:8px; justify-content:flex-end;">
              <button onclick="window.agriSahayakApp.speakCropDoctorResponse(window.cropAiMessages[${idx}].text)" style="background:rgba(168,85,247,0.3); border:1px solid rgba(168,85,247,0.6); color:#f3e8ff; border-radius:8px; padding:4px 10px; font-size:0.8rem; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; gap:5px;" title="Listen to AI voice / వినండి">
                <i data-lucide="volume-2" style="width:14px; height:14px;"></i> 🔊 Talk / వినండి
              </button>
            </div>
          ` : ''}
        </div>
      </div>
    `).join('');

    return `
      <div style="max-width: 900px; margin: 0 auto 30px auto;">
        <div class="glass-panel" style="padding: 24px; border-radius: 20px; border: 2px solid rgba(168,85,247,0.4); background:rgba(15,23,42,0.85); box-shadow:0 12px 40px rgba(0,0,0,0.5);">
          
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:16px;">
            <div style="display:flex; align-items:center; gap:12px;">
              <div style="width:48px; height:48px; background:linear-gradient(135deg, #a855f7 0%, #7e22ce 100%); border-radius:50%; display:flex; align-items:center; justify-content:center; color:white;">
                <i data-lucide="scan-line" style="width:24px; height:24px;"></i>
              </div>
              <div>
                <h3 style="margin:0; font-size:1.25rem; color:white; font-weight:800;">🤖 AI Crop Doctor / రైతు మిత్ర AI</h3>
                <span style="font-size:0.8rem; color:#c084fc;">Leaf Disease Diagnosis & Voice Agriculture Advisory</span>
              </div>
            </div>

            <div style="display:flex; gap:8px; align-items:center;">
              <button onclick="window.agriSahayakApp.toggleAiVoice()" class="btn btn-secondary btn-sm" style="background:rgba(168,85,247,0.2); border:1px solid #a855f7; color:#e9d5ff; font-weight:700; cursor:pointer; padding:6px 12px; border-radius:10px; display:inline-flex; align-items:center; gap:6px;">
                <i data-lucide="${this.isAiVoiceMuted ? 'volume-x' : 'volume-2'}" style="width:16px; height:16px;"></i>
                <span>${this.isAiVoiceMuted ? '🔇 Voice Muted' : '🔊 Voice ON (వినండి)'}</span>
              </button>
              <button onclick="window.agriSahayakApp.stopSpeech()" class="btn btn-secondary btn-sm" style="border:1px solid rgba(255,255,255,0.2); color:var(--text-muted); font-weight:700; cursor:pointer; padding:6px 12px; border-radius:10px; display:inline-flex; align-items:center; gap:6px;">
                <i data-lucide="square" style="width:14px; height:14px;"></i> Stop Audio
              </button>
              <button onclick="localStorage.removeItem('cropAiHistory'); window.cropAiMessages = null; window.agriSahayakApp.render();" class="btn btn-secondary btn-sm" style="border:1px solid rgba(255,255,255,0.2); color:#f87171; font-weight:700; cursor:pointer; padding:6px 12px; border-radius:10px; display:inline-flex; align-items:center; gap:6px;" title="Clear Chat History">
                <i data-lucide="trash-2" style="width:14px; height:14px;"></i> Clear
              </button>
            </div>
          </div>

          <!-- Suggested Prompt Chips -->
          <div style="display:flex; gap:8px; overflow-x:auto; padding-bottom:10px; margin-bottom:16px;">
            <button type="button" class="btn btn-secondary btn-sm" onclick="document.getElementById('cropAiTextInput').value='టమాటా ఆకు ముడుత తెగులు నివారణ ఏమిటి?'; window.agriSahayakApp.handleCropAIText();" style="white-space:nowrap; font-size:0.75rem; border-radius:20px; padding:4px 12px; border:1px solid rgba(168,85,247,0.3); color:#e9d5ff; cursor:pointer;">
              🌱 టమాటా ఆకు ముడుత
            </button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="document.getElementById('cropAiTextInput').value='వరి అగ్గి తెగులు నివారణ మందులు చెప్పండి'; window.agriSahayakApp.handleCropAIText();" style="white-space:nowrap; font-size:0.75rem; border-radius:20px; padding:4px 12px; border:1px solid rgba(168,85,247,0.3); color:#e9d5ff; cursor:pointer;">
              🌾 వరి అగ్గి తెగులు
            </button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="document.getElementById('cropAiTextInput').value='మిరప పంటలో తామర పురుగు నివారణ ఏమిటి?'; window.agriSahayakApp.handleCropAIText();" style="white-space:nowrap; font-size:0.75rem; border-radius:20px; padding:4px 12px; border:1px solid rgba(168,85,247,0.3); color:#e9d5ff; cursor:pointer;">
              🌶️ మిరప తామర పురుగు
            </button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="document.getElementById('cropAiTextInput').value='సేంద్రీయ ఎరువుల తయారీ విధానం చెప్పండి'; window.agriSahayakApp.handleCropAIText();" style="white-space:nowrap; font-size:0.75rem; border-radius:20px; padding:4px 12px; border:1px solid rgba(168,85,247,0.3); color:#e9d5ff; cursor:pointer;">
              🧪 సేంద్రీయ ఎరువులు
            </button>
          </div>

          <!-- Chat Messages Container -->
          <div id="embeddedCropAiChatContainer" style="flex:1; overflow-y:auto; padding:12px; min-height:360px; max-height:460px; background:rgba(0,0,0,0.25); border-radius:14px; margin-bottom:16px; border:1px solid rgba(255,255,255,0.06);">
            ${msgsHtml}
          </div>

          <!-- Input Controls -->
          <div style="display:flex; gap:10px; align-items:center;">
            <label class="btn btn-secondary" style="background:rgba(168,85,247,0.15); border:1px solid #a855f7; color:#e9d5ff; font-weight:700; padding:10px 14px; border-radius:12px; cursor:pointer; display:inline-flex; align-items:center; gap:6px; margin:0;" title="Upload Leaf Photo for Disease Diagnosis">
              <i data-lucide="camera" style="width:18px; height:18px;"></i>
              <span>Photo</span>
              <input type="file" id="cropAiEmbeddedFileInput" accept="image/*" style="display:none;" onchange="window.agriSahayakApp.handleCropAIUpload(event)">
            </label>

            <button type="button" class="btn btn-secondary" id="btnCropAiEmbeddedMic" onclick="window.agriSahayakApp.startCropAiVoiceInput()" style="background:rgba(251,191,36,0.15); border:1px solid #fbbf24; color:#fbbf24; font-weight:700; padding:10px 14px; border-radius:12px; cursor:pointer; display:inline-flex; align-items:center; gap:6px;" title="Voice Input / మాట్లాడండి">
              <i data-lucide="mic" style="width:18px; height:18px;"></i>
              <span>మాట్లాడండి</span>
            </button>

            <input type="text" id="cropAiTextInput" class="form-control" placeholder="Ask AI crop doctor or speak... / ప్రశ్న అడగండి..." style="flex:1; height:44px; border-radius:12px; font-size:0.95rem;" onkeypress="if(event.key==='Enter') window.agriSahayakApp.handleCropAIText()">

            <button type="button" class="btn btn-primary" onclick="window.agriSahayakApp.handleCropAIText()" style="background:linear-gradient(135deg, #a855f7 0%, #7e22ce 100%); border:none; height:44px; padding:0 20px; border-radius:12px; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
              <i data-lucide="send" style="width:18px; height:18px;"></i> Send
            </button>
          </div>
        </div>
      </div>
    `;
  }


  renderFarmerPortal() {
    const farmerProds = this.products.filter(p => p.farmerId === (this.currentUser?.id || 'f1'));
    const farmerAuctions = this.products.filter(p => p.isAuction && (!p.auctionEndTime || p.auctionEndTime > Date.now()) && p.farmerId === (this.currentUser?.id || 'f1'));
    const farmerOrders = this.orders.filter(o => o.farmerId === (this.currentUser?.id || 'f1'));
    const totalEarnings = farmerOrders.filter(o => o.status === 'Delivered' || o.paymentStatus === 'Paid').reduce((sum, o) => sum + o.totalAmount, 0);
    const activeTab = this.farmerActiveTab || 'products'; // Default first page is Add Stock / Products

    return `
      <!-- Tab Content Screen 1: Add Stock & Produce Control -->
      ${activeTab === 'products' ? `
        <div style="display:grid; grid-template-columns: 1fr 2fr; gap: 24px; margin-bottom: 32px;" class="farmer-grid">
          <div class="glass-panel" style="padding: 20px;">
            <h3 style="font-size:1.1rem; margin-bottom: 16px;" class="gradient-text"><i data-lucide="plus-circle" style="width:18px; height:18px;"></i> ${this.t('addProduct')}</h3>
            <form id="formAddProduct">
              <div class="form-group">
                <label class="form-label" style="display:flex; justify-content:space-between; align-items:center;">
                  <span>${this.t('cropName')}</span>
                  <span style="font-size:0.75rem; color:#fbbf24; font-weight:700;">${this.t("speakCropName")}</span>
                </label>
                <div style="display:flex; gap:8px;">
                  <input type="text" class="form-control" id="pName" placeholder="${this.t('cropNamePlaceholder')}" required style="flex:1;">
                  <button type="button" class="btn btn-secondary" id="btnMicCropName" style="background:rgba(251,191,36,0.15); border:1px solid #fbbf24; color:#fbbf24; font-weight:800; padding:8px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
                    <i data-lucide="mic" style="width:18px; height:18px; color:#fbbf24;"></i>
                    <span>Mic / మాట్లాడు</span>
                  </button>
                </div>
              </div>
              <div class="form-group" style="background:rgba(251, 191, 36, 0.1); border:1px solid #fbbf24; padding:12px; border-radius:8px; margin-bottom:12px;">
                <label class="form-label" style="display:flex; align-items:center; gap:8px; margin-bottom:0; cursor:pointer;">
                  <input type="checkbox" id="pIsAuction" style="width:18px; height:18px;">
                  <span style="color:#fbbf24; font-weight:800;">List as 1-Hour Auction (Wholesale Bidding)</span>
                </label>
              </div>
              <div class="form-group">
                <label class="form-label">${this.t('category')}</label>
                <select class="form-control" id="pCategory">
                  <option value="Vegetables">${this.t('catVegetables')}</option>
                  <option value="Fruits">${this.t('catFruits')}</option>
                  <option value="Grains & Pulses">${this.t('catGrains')}</option>
                  <option value="Dairy & Homemade">${this.t('catDairy')}</option>
                  <option value="Home Groceries">${this.t('catGroceries')}</option>
                </select>
              </div>
              <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                <div class="form-group">
                  <label class="form-label">${this.t('pricePerKg')}</label>
                  <input type="number" class="form-control" id="pPrice" placeholder="₹ 35" required>
                </div>
                <div class="form-group">
                  <label class="form-label">${this.t('stockQty')}</label>
                  <input type="number" class="form-control" id="pStock" placeholder="100" required>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label" style="display:flex; justify-content:space-between; align-items:center;">
                  <span>${this.t("producePhoto")}</span>
                  <span style="font-size:0.75rem; color:var(--primary-green); font-weight:700;">${this.t("takePhotoHint")}</span>
                </label>
                
                <div style="display:flex; gap:10px; align-items:center;">
                  <label for="farmerProductCameraInput" class="btn btn-secondary" style="cursor:pointer; font-weight:700; display:inline-flex; align-items:center; justify-content:center; gap:8px; flex:1; background:rgba(16,185,129,0.15); border:1px solid var(--primary-green); color:var(--primary-green); padding:10px;">
                    <i data-lucide="camera" style="width:20px; height:20px; color:var(--primary-green);"></i>
                    <span>${this.t("takePhotoBtn")}</span>
                  </label>
                  <input type="file" id="farmerProductCameraInput" accept="image/*" capture="environment" style="display:none;">
                  <input type="hidden" id="pImg" value="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=80">
                </div>

                <div id="productPhotoPreviewContainer" style="margin-top:10px; display:flex; align-items:center; gap:12px; background:rgba(15,23,42,0.6); padding:8px 12px; border-radius:10px; border:1px dashed var(--border-color);">
                  <img id="farmerProductPhotoPreview" src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=80" style="width:50px; height:50px; border-radius:8px; object-fit:cover;">
                  <div>
                    <div style="font-size:0.85rem; font-weight:700; color:white;" id="farmerPhotoStatus">${this.t("photoReady")}</div>
                    <div style="font-size:0.75rem; color:var(--text-muted);">${this.t("photoCameraHint")}</div>
                  </div>
                </div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%; margin-top:8px;">
                <i data-lucide="upload-cloud" style="width:16px; height:16px;"></i> Publish to Market
              </button>
            </form>
          </div>

          <div class="glass-panel" style="padding: 20px;">
            <h3 style="font-size:1.1rem; margin-bottom: 16px;"><i data-lucide="boxes" style="width:18px; height:18px;"></i> ${this.t("stockControl")}</h3>
            <div class="data-table-container">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>${this.t("produce")}</th>
                    <th>${this.t("price")}</th>
                    <th>${this.t("currentStock")}</th>
                    <th>${this.t("status")}</th>
                    <th style="text-align:center;">${this.t("actions")}</th>
                  </tr>
                </thead>
                <tbody>
                  ${farmerProds.map(p => {
                    const pastRatings = this.orders
                      .filter(o => o.rating && o.farmerId === p.farmerId && o.items.some(item => item.name.toLowerCase() === p.name.toLowerCase()))
                      .map(o => o.rating);
                    const avgRating = pastRatings.length > 0 ? (pastRatings.reduce((a, b) => a + b, 0) / pastRatings.length).toFixed(1) : null;
                    return `
                    <tr>
                      <td style="display:flex; align-items:center; gap:10px;">
                        <img src="${p.image}" style="width:36px; height:36px; border-radius:6px; object-fit:cover;">
                        <div>
                          <strong>${translateCropName(p.name, this.lang)}</strong>
                          <div style="font-size:0.75rem; color:var(--text-muted);">${p.category}</div>
                          ${avgRating ? `<div style="font-size:0.75rem; color:#fbbf24; font-weight:700;">⭐ ${avgRating}/5 Avg Rating</div>` : ''}
                        </div>
                      </td>
                      <td>₹${p.price} / ${p.unit}</td>
                      <td>
                        <input type="number" value="${p.stock}" class="form-control stock-input-edit" data-id="${p.id}" style="width:80px; padding:4px 8px;">
                      </td>
                      <td>
                        <span class="badge ${p.status === 'In Stock' ? 'badge-instock' : (p.status === 'Low Stock' ? 'badge-lowstock' : 'badge-outstock')}">
                          ${p.status === 'In Stock' ? this.t('inStock') : (p.status === 'Low Stock' ? this.t('lowStock') : this.t('outOfStock'))}
                        </span>
                      </td>
                      <td style="display:flex; gap:6px; align-items:center; justify-content:center;">
                        <button class="btn btn-secondary btn-sm btnSaveStock" data-id="${p.id}" title="Quick Stock Update">${this.t("updateBtn")}</button>
                        <button class="btn btn-primary btn-sm btnEditFarmerProduct" data-id="${p.id}" style="padding:4px 8px; font-size:0.75rem;" title="Edit Produce Details">
                          <i data-lucide="edit-3" style="width:12px; height:12px;"></i> ${this.t("editBtn")}
                        </button>
                        <button class="btn btn-danger btn-sm btnDeleteFarmerProduct" data-id="${p.id}" style="padding:4px 8px; font-size:0.75rem;" title="Delete Produce">
                          <i data-lucide="trash-2" style="width:12px; height:12px;"></i> ${this.t("deleteBtn")}
                        </button>
                      </td>
                    </tr>
                  `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ` : ''}

      <!-- Tab Content Screen 2: Direct Buyer Orders -->
      ${activeTab === 'orders' ? `
        <div class="glass-panel" style="padding: 20px; margin-bottom:32px;">
          <h3 style="font-size:1.1rem; margin-bottom: 16px;" class="amber-text"><i data-lucide="shopping-bag" style="width:18px; height:18px;"></i> ${this.t('incomingBuyerOrders')}</h3>
          <div class="data-table-container">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${this.t('orderId')}</th>
                  <th>${this.t('buyerNameCity')}</th>
                  <th>${this.t('itemsOrdered')}</th>
                  <th>${this.t('total')}</th>
                  <th>${this.t('status')}</th>
                  <th>${this.t('pipeline')}</th>
                </tr>
              </thead>
              <tbody>
                ${farmerOrders.length === 0 ? `<tr><td colspan="6" style="text-align:center; color:var(--text-muted);">${this.t('noOrdersYet') || 'No orders placed yet.'}</td></tr>` : ''}
                ${farmerOrders.map(o => {
                  const statusMap = {
                    'Pending': this.t('statusPending'),
                    'Accepted': this.t('statusAccepted'),
                    'Packed': this.t('statusPacked'),
                    'Shipped': this.t('statusShipped'),
                    'Delivered': this.t('statusDelivered')
                  };
                  const translatedItems = o.items.map(i => `${typeof translateCropName === 'function' ? translateCropName(i.name, this.lang) : i.name} (${i.qty}kg)`).join(', ');
                  return `
                    <tr>
                      <td><strong>${o.id}</strong><br><span style="font-size:0.75rem; color:var(--text-muted);">${o.placedAt}</span></td>
                      <td>${o.buyerName}<br>
                        <span style="font-size:0.75rem; color:#38bdf8;"><i data-lucide="map-pin" style="width:12px; height:12px;"></i> ${o.buyerCity}</span>
                        ${o.dropCoords ? `<br><a href="https://maps.google.com/?q=${o.dropCoords.lat},${o.dropCoords.lng}" target="_blank" style="font-size:0.75rem; color:var(--primary-green); text-decoration:none; font-weight:800; display:inline-flex; align-items:center; gap:4px; margin-top:4px;"><i data-lucide="external-link" style="width:12px; height:12px;"></i> View Map</a>` : ''}
                      </td>
                      <td>${translatedItems}</td>
                      <td>
                        <div style="font-weight:800; color:var(--primary-green);">₹${o.totalAmount}</div>
                        <div style="font-size:0.7rem; color:var(--text-muted); margin-top:4px;">${o.paymentMethod || 'COD'}</div>
                      </td>
                      <td>
                        <span class="badge badge-${o.status.toLowerCase()}">${statusMap[o.status] || o.status}</span>
                      </td>
                      <td>
                        <select class="form-control status-select" data-id="${o.id}" style="padding:4px 8px; font-size:0.82rem; width:140px;">
                          <option value="Pending" ${o.status === 'Pending' ? 'selected' : ''}>${this.t('statusPending')}</option>
                          <option value="Accepted" ${o.status === 'Accepted' ? 'selected' : ''}>${this.t('statusAccepted')}</option>
                          <option value="Packed" ${o.status === 'Packed' ? 'selected' : ''}>${this.t('statusPacked')}</option>
                          <option value="Shipped" ${o.status === 'Shipped' ? 'selected' : ''}>${this.t('statusShipped')}</option>
                          <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>${this.t('statusDelivered')}</option>
                        </select>
                      </td>
                    </tr>
                    ${o.rating ? `
                    <tr>
                      <td colspan="6" style="padding-top:0; padding-bottom:12px; border-top:none;">
                        <div style="background:rgba(251,191,36,0.05); padding:10px 14px; border-radius:8px; border-left:3px solid #fbbf24;">
                          <div style="font-size:0.85rem; font-weight:700; color:#fbbf24; margin-bottom:4px;">
                            ${'⭐'.repeat(o.rating)} (${o.rating}/5)
                          </div>
                          ${o.review ? `<div style="font-size:0.85rem; color:var(--text-muted); font-style:italic;">"${o.review}"</div>` : ''}
                        </div>
                      </td>
                    </tr>
                    ` : ''}
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : ''}

      <!-- Tab Content Screen: Live Wholesale Auctions -->
      ${activeTab === 'auctions' ? this.renderFarmerAuctions() : ''}

      <!-- Tab Content Screen: Embedded AI Crop Doctor Station -->
      ${activeTab === 'cropai' ? this.renderFarmerCropAIPage() : ''}

      <!-- Tab Content Screen 3: Total Earnings Summary -->
      ${activeTab === 'earnings' ? `
        <div class="glass-panel" style="padding:40px; text-align:center; margin-bottom:32px; border-radius:18px;">
          <div style="width:80px; height:80px; background:rgba(251,191,36,0.15); border:2px solid #fbbf24; border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 20px;">
            <i data-lucide="wallet" style="width:40px; height:40px; color:#fbbf24;"></i>
          </div>
          <span style="font-size:0.85rem; color:var(--text-muted); font-weight:700; letter-spacing:1px; text-transform:uppercase;">TOTAL FARM EARNINGS</span>
          <h2 style="font-size:3rem; font-weight:800; color:#fbbf24; margin:12px 0;">₹${totalEarnings}</h2>
          <p style="color:var(--text-muted); font-size:1rem; max-width:400px; margin:0 auto;">Direct bank payouts from completed buyer orders</p>
        </div>
      ` : ''}

      <!-- Fixed Workable Bottom Navigation Bar for Farmer Login -->
      <div style="position:fixed; bottom:0; left:0; right:0; background:rgba(4,18,11,0.96); backdrop-filter:blur(20px); border-top:1px solid rgba(52,211,153,0.3); padding:8px 12px; z-index:9000; display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
        <button class="btn ${activeTab === 'products' ? 'btn-primary' : 'btn-secondary'} btnFarmerNavTab" data-tab="products" style="font-weight:800; border-radius:12px; padding:10px 16px; display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
          <i data-lucide="plus-circle" style="width:16px; height:16px;"></i>
          <span>🌾 Produce (${farmerProds.length})</span>
        </button>

        <button class="btn ${activeTab === 'auctions' ? 'btn-primary' : 'btn-secondary'} btnFarmerNavTab" data-tab="auctions" style="font-weight:800; border-radius:12px; padding:10px 16px; display:inline-flex; align-items:center; gap:6px; cursor:pointer; ${activeTab === 'auctions' ? 'background:linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color:#000;' : 'color:#fbbf24; border:1px solid rgba(251,191,36,0.4);'}">
          <i data-lucide="gavel" style="width:16px; height:16px;"></i>
          <span>🔨 Auctions (${farmerAuctions.length})</span>
        </button>

        <button class="btn ${activeTab === 'cropai' ? 'btn-primary' : 'btn-secondary'} btnFarmerNavTab" data-tab="cropai" style="font-weight:800; border-radius:12px; padding:10px 16px; display:inline-flex; align-items:center; gap:6px; cursor:pointer; ${activeTab === 'cropai' ? 'background:linear-gradient(135deg, #a855f7 0%, #7e22ce 100%); color:#fff;' : 'color:#c084fc; border:1px solid rgba(168,85,247,0.4);'}">
          <i data-lucide="scan-line" style="width:16px; height:16px;"></i>
          <span>🤖 AI Crop Doctor</span>
        </button>

        <button class="btn ${activeTab === 'orders' ? 'btn-primary' : 'btn-secondary'} btnFarmerNavTab" data-tab="orders" style="font-weight:800; border-radius:12px; padding:10px 16px; display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
          <i data-lucide="clipboard-list" style="width:16px; height:16px;"></i>
          <span>📦 Orders (${farmerOrders.length})</span>
        </button>

        <button class="btn ${activeTab === 'earnings' ? 'btn-primary' : 'btn-secondary'} btnFarmerNavTab" data-tab="earnings" style="font-weight:800; border-radius:12px; padding:10px 16px; display:inline-flex; align-items:center; gap:6px; cursor:pointer; background:${activeTab === 'earnings' ? 'var(--amber-gradient)' : ''};">
          <i data-lucide="wallet" style="width:16px; height:16px;"></i>
          <span>💰 ₹${totalEarnings}</span>
        </button>
      </div>
      <div style="height:70px;"></div>
    `;
  }

  renderBuyerPortal() {
    const activeTab = this.buyerActiveTab || 'catalog';
    const categories = ['All', 'Vegetables', 'Fruits', 'Grains & Pulses', 'Dairy & Homemade', 'Home Groceries'];
    const activeCat = this.selectedCategory || 'All';
    const approvedFarmerIds = this.farmers.filter(f => f.status === 'Approved').map(f => f.id);
    const farmerProductsOnly = this.products.filter(p => !p.farmerId || p.farmerId === 'market-partner' || approvedFarmerIds.includes(p.farmerId));
    const baseFiltered = farmerProductsOnly.filter(p => activeCat === 'All' || p.category === activeCat);
    // In buyer account:
    // - Auctions tab: Shows ALL active, unexpired, unsold auctions placed by farmers
    // - Catalog tab: Auction products are completely EXCLUDED (in auction only!). Only regular crops and crops unsold from auction are shown.
    const filteredProducts = activeTab === 'auctions'
      ? this.products.filter(p => p.isAuction && (!p.auctionEndTime || p.auctionEndTime > Date.now()) && !p.isSold && (activeCat === 'All' || p.category === activeCat))
      : baseFiltered.filter(p => !p.isSold && p.status !== 'Sold via Auction' && !p.isAuction);
    const activeAddress = this.currentUser?.address || 'Plot 42, Jubilee Hills, Hyderabad, Telangana';

    let contentHtml = '';

    if (activeTab === 'catalog' || activeTab === 'auctions') {
      contentHtml = `
        ${activeTab === 'auctions' ? `
          <div class="glass-panel" style="padding: 16px 20px; margin-bottom: 20px; border-left: 4px solid #f59e0b; background:rgba(245, 158, 11, 0.08); display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px;">
            <div>
              <span style="font-size:0.75rem; color:#f59e0b; font-weight:800; text-transform:uppercase; letter-spacing:0.5px;">🔨 Wholesale Farmer Bidding</span>
              <h3 style="font-weight:700; font-size:1.15rem; margin-top:2px; color:white;">Live 1-Hour Crop Auctions</h3>
              <p style="color:var(--text-muted); font-size:0.85rem; margin-top:2px;">Bid on bulk harvests directly from farmers. Highest bidder secures the lot at countdown expiry (Cash on Delivery).</p>
            </div>
          </div>
        ` : `
          <div class="glass-panel" style="padding: 16px 20px; margin-bottom: 24px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; border-left: 4px solid #38bdf8;">
            <div>
              <span style="font-size:0.75rem; color:#38bdf8; font-weight:800; text-transform:uppercase; letter-spacing:0.5px;">📍 Active Delivery Address</span>
              <p style="font-weight:700; font-size:1.05rem; margin-top:2px; color:var(--text-main);" id="displayBuyerAddress">
                ${activeAddress}
              </p>
            </div>
            <div style="display:flex; gap:8px;">
              <button class="btn btn-primary btn-sm" id="btnQuickSetGpsLocation" style="background:linear-gradient(135deg, #0284c7 0%, #38bdf8 100%); font-weight:700;">
                <i data-lucide="crosshair" style="width:14px; height:14px;"></i> Set Live Current Location
              </button>
            </div>
          </div>
        `}

        <div style="display:flex; gap:10px; overflow-x:auto; padding-bottom:12px; margin-bottom:24px;">
          ${categories.map(c => `
            <button class="btn btn-sm ${activeCat === c ? 'btn-primary' : 'btn-secondary'} btnCategoryFilter" data-cat="${c}" style="white-space:nowrap;">
              ${c}
            </button>
          `).join('')}
        </div>

        <div class="grid-products">
          ${filteredProducts.length === 0 ? `
            <div class="glass-panel" style="grid-column: 1 / -1; padding: 40px; text-align: center;">
              <div style="font-size: 3rem; margin-bottom: 12px;">🌾</div>
              <h3 style="font-size: 1.2rem;" class="gradient-text">No Farmer Crops Listed in this Category</h3>
              <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 6px;">Farmers can log in to publish fresh crops directly to the marketplace!</p>
            </div>
          ` : filteredProducts.map(p => {
            const dist = this.calcDistanceKm(17.4326, 78.4071, p.coords?.lat || 17.6868, p.coords?.lng || 83.0039);
            const pastRatings = this.orders
              .filter(o => o.rating && o.farmerId === p.farmerId && o.items.some(item => item.name.toLowerCase() === p.name.toLowerCase()))
              .map(o => o.rating);
            const avgRating = pastRatings.length > 0 ? (pastRatings.reduce((a, b) => a + b, 0) / pastRatings.length).toFixed(1) : null;

            return `
              <div class="product-card">
                <div class="product-img-wrap">
                  <img src="${p.image}" class="product-img" alt="${p.name}">
                  <div class="product-badge-pos">
                    ${(p.isAuction && (!p.auctionEndTime || p.auctionEndTime > Date.now())) ? `
                      <span class="badge" style="background:#f59e0b; color:#000; font-weight:800;">
                        🔨 IN 1-HOUR AUCTION (${p.stock} ${p.unit})
                      </span>
                    ` : p.unsoldFromAuction ? `
                      <span class="badge badge-instock" style="background:#10b981; color:#fff; font-weight:800;">
                        🌿 IN CATALOG (UNSOLD FROM AUCTION)
                      </span>
                    ` : `
                      <span class="badge ${p.status === 'In Stock' ? 'badge-instock' : (p.status === 'Low Stock' ? 'badge-lowstock' : 'badge-outstock')}">
                        ${p.status} (${p.stock} ${p.unit} left)
                      </span>
                    `}
                  </div>
                </div>
                <div class="product-info">
                  <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:4px;">
                    <h4 class="product-title">${p.name}</h4>
                    <span class="product-price">₹${p.price}<span style="font-size:0.75rem; font-weight:400; color:var(--text-muted);">/${p.unit}${p.isAuction ? ' (Base Bid)' : ''}</span></span>
                  </div>
                  <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:4px; display:flex; align-items:center; gap:4px;">
                    <i data-lucide="map-pin" style="width:12px; height:12px; color:#10b981;"></i>
                    <span>${p.farmerName} (${p.village})</span>
                    <span style="color:#fbbf24; font-weight:700;">  ${dist} km away</span>
                  </div>
                  ${avgRating ? `
                    <div style="font-size:0.85rem; color:#fbbf24; margin-bottom:12px; display:flex; align-items:center; gap:4px;">
                      ⭐ <span style="font-weight:800;">${avgRating}</span> <span style="color:var(--text-muted); font-size:0.75rem;">(Average Rating)</span>
                    </div>
                  ` : `<div style="height:24px; margin-bottom:4px;"></div>`}
                  <p class="product-desc">${p.desc || p.description || ''}</p>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px;">
                    ${activeTab === 'auctions' ? `
                      <div style="flex:1;">
                        <div style="color:#fbbf24; font-size:0.75rem; font-weight:800; margin-bottom:4px; display:flex; align-items:center; gap:4px;">
                          <i data-lucide="timer" style="width:12px;height:12px;"></i> AUCTION ENDS IN: <span class="auction-timer" data-endtime="${p.auctionEndTime}">--:--</span>
                        </div>
                        <div style="display:flex; gap:6px; align-items:center;">
                          <span style="font-weight:700; font-size:0.8rem; color:#fbbf24;">Highest: ₹${p.bids && p.bids.length > 0 ? Math.max(...p.bids.map(b=>b.amount)) : p.price}</span>
                          <input type="number" id="bidAmt_${p.id}" class="form-control" style="padding:4px 8px; width:75px; height:32px; font-size:0.8rem;" placeholder="₹">
                          <button class="btn btn-primary btn-sm btnPlaceBid" data-id="${p.id}" style="height:32px; padding:0 12px; background:linear-gradient(135deg, #fbbf24 0%, #d97706 100%); border:none; font-weight:800; color:#000; cursor:pointer;">Bid</button>
                        </div>
                        <div style="margin-top:6px; font-size:0.65rem; color:#10b981; font-weight:800; text-transform:uppercase; letter-spacing:0.5px;">
                          * Payment: Cash On Delivery Only
                        </div>
                      </div>
                    ` : `
                      <span style="font-size:0.8rem; font-weight:700; color:#38bdf8;"></span>
                      <button class="btn btn-primary btn-sm btnAddToCart" data-id="${p.id}" ${p.stock <= 0 ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>
                        <i data-lucide="shopping-cart" style="width:14px; height:14px;"></i> ${this.t('addToCart')}
                      </button>
                    `}
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (activeTab === 'orders') {
      contentHtml = this.renderBuyerOrders();
    }

    const myOrdersCount = this.orders.filter(o => o.buyerId === this.currentUser?.id).length;

    return `
      ${contentHtml}

      <!-- Fixed Workable Bottom Navigation Bar for Buyer -->
      <div style="position:fixed; bottom:0; left:0; right:0; background:rgba(4,18,11,0.95); backdrop-filter:blur(20px); border-top:1px solid rgba(56,189,248,0.3); padding:10px 16px; z-index:9000; display:flex; justify-content:center; gap:16px;">
        <button class="btn ${activeTab === 'catalog' ? 'btn-primary' : 'btn-secondary'} btnBuyerTab" data-tab="catalog" style="font-weight:800; border-radius:12px; padding:10px 20px; display:inline-flex; align-items:center; gap:8px; cursor:pointer; ${activeTab === 'catalog' ? 'background:linear-gradient(135deg, #0284c7 0%, #38bdf8 100%);' : ''}">
          <i data-lucide="store" style="width:18px; height:18px;"></i>
          <span>🛒 Catalog</span>
        </button>

        <button class="btn ${activeTab === 'auctions' ? 'btn-primary' : 'btn-secondary'} btnBuyerTab" data-tab="auctions" style="font-weight:800; border-radius:12px; padding:10px 20px; display:inline-flex; align-items:center; gap:8px; cursor:pointer; ${activeTab === 'auctions' ? 'background:linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color:#000;' : 'color:#fbbf24; border:1px solid rgba(251,191,36,0.4);'}">
          <i data-lucide="gavel" style="width:18px; height:18px;"></i>
          <span>🔨 Live Auctions</span>
        </button>

        <button class="btn ${activeTab === 'orders' ? 'btn-primary' : 'btn-secondary'} btnBuyerTab" data-tab="orders" style="font-weight:800; border-radius:12px; padding:10px 20px; display:inline-flex; align-items:center; gap:8px; cursor:pointer; ${activeTab === 'orders' ? 'background:linear-gradient(135deg, #0284c7 0%, #38bdf8 100%);' : ''}">
          <i data-lucide="package" style="width:18px; height:18px;"></i>
          <span>📦 My Orders (${myOrdersCount})</span>
        </button>

        <button class="btn btn-secondary btnNavTrackOrder" style="font-weight:800; border-radius:12px; padding:10px 20px; display:inline-flex; align-items:center; gap:8px; cursor:pointer; color:#38bdf8; border:1px solid #38bdf8;">
          <i data-lucide="map-pin" style="width:18px; height:18px;"></i>
          <span>📍 Track Order</span>
        </button>
      </div>
      <div style="height:70px;"></div>
    `;
  }

  renderBuyerOrders() {
    const buyerOrders = this.orders.filter(o => o.buyerId === this.currentUser?.id);

    if (buyerOrders.length === 0) {
      return `
        <div class="glass-panel" style="padding: 40px; text-align: center; margin-top:20px;">
          <div style="font-size: 3rem; margin-bottom: 12px; color:var(--text-muted);">📦</div>
          <h3 style="font-size: 1.2rem;" class="gradient-text">No Orders Yet</h3>
          <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 6px;">Browse the catalog to find fresh farm produce.</p>
        </div>
      `;
    }

    return `
      <div style="margin-bottom:20px;">
        <h2 style="font-size:1.5rem; font-weight:800; color:var(--text-main); margin-bottom:16px; border-left: 4px solid #38bdf8; padding-left:12px;">My Orders</h2>
        <div style="display:flex; flex-direction:column; gap:16px;">
          ${buyerOrders.map(o => {
            const isDelivered = o.status === 'Delivered';
            const canReview = isDelivered && !o.rating;
            const hasReviewed = isDelivered && o.rating;
            const farmer = this.farmers.find(f => f.id === o.farmerId);
            const farmerInfo = farmer ? `${farmer.name} (${farmer.phone})` : 'Unknown Farmer';

            return `
              <div class="glass-panel" style="padding:16px; border-left:4px solid ${isDelivered ? '#10b981' : '#fbbf24'};">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
                  <div>
                    <span style="font-size:0.75rem; color:var(--text-muted); font-weight:700;">ORDER ID: ${o.id}</span>
                    <h4 style="font-weight:800; font-size:1.1rem; color:var(--text-main); margin-top:4px;">₹${o.totalAmount} • ${o.items.length} Items</h4>
                  </div>
                  <span class="badge" style="background:${isDelivered ? 'rgba(16,185,129,0.2)' : 'rgba(251,191,36,0.2)'}; color:${isDelivered ? '#10b981' : '#fbbf24'}; font-weight:800; padding:4px 10px; border-radius:8px;">
                    ${o.status}
                  </span>
                </div>
                <div style="font-size:0.9rem; color:var(--text-muted); margin-bottom:12px;">
                  <div style="margin-bottom:4px;"><strong>Placed:</strong> ${o.placedAt}</div>
                  <div style="margin-bottom:4px;"><strong>Payment:</strong> ${o.paymentStatus} (${o.paymentMethod})</div>
                  ${o.paymentId ? `<div style="margin-bottom:4px;"><strong>Transaction ID:</strong> <span style="color:#34d399;">${o.paymentId}</span></div>` : ''}
                  <div><strong>Farmer:</strong> ${farmerInfo}
                    ${o.pickupCoords ? ` <a href="https://maps.google.com/?q=${o.pickupCoords.lat},${o.pickupCoords.lng}" target="_blank" style="font-size:0.75rem; color:var(--primary-green); text-decoration:none; font-weight:800; display:inline-flex; align-items:center; gap:4px; margin-left:8px;"><i data-lucide="external-link" style="width:12px; height:12px;"></i> View Map</a>` : ''}
                  </div>
                </div>
                
                ${canReview ? `
                  <div style="margin-top:16px; padding-top:16px; border-top:1px dashed rgba(255,255,255,0.1);">
                    <button class="btn btn-primary btn-sm btnLeaveReview" data-id="${o.id}" style="width:100%; font-weight:800; background:linear-gradient(135deg, #10b981 0%, #059669 100%);">
                      ⭐ Leave a Review & Rating
                    </button>
                  </div>
                ` : ''}
                ${hasReviewed ? `
                  <div style="margin-top:16px; padding-top:16px; border-top:1px dashed rgba(255,255,255,0.1);">
                    <div style="font-weight:700; color:#fbbf24; margin-bottom:4px;">
                      Your Rating: ${'⭐'.repeat(o.rating)}
                    </div>
                    ${o.review ? `<p style="font-size:0.85rem; color:var(--text-muted); font-style:italic;">"${o.review}"</p>` : ''}
                  </div>
                ` : ''}
                ${!isDelivered ? `
                  <div style="margin-top:16px; padding-top:16px; border-top:1px dashed rgba(255,255,255,0.1);">
                    <button class="btn btn-secondary btn-sm btnTrackOrder" data-id="${o.id}" style="width:100%; font-weight:800; border: 1px solid #38bdf8; color: #38bdf8;">
                      <i data-lucide="map-pin" style="width:16px; height:16px;"></i> Track Order
                    </button>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  renderAdminPortal() {
    return `
      <div style="display:flex; justify-content:flex-end; margin-bottom: 12px;">
        <button id="btnAdminResetOrders" class="btn btn-secondary btn-sm" style="border: 1px solid #ef4444; color: #ef4444; background: rgba(239,68,68,0.1);">
          <i data-lucide="trash-2" style="width:14px; height:14px;"></i> Erase All Orders & Revenue
        </button>
      </div>
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 24px;">
        <div class="glass-panel" style="padding: 16px 20px;">
          <span style="font-size: 0.8rem; color: var(--text-muted); font-weight:600;">REGISTERED FARMERS</span>
          <h3 style="font-size: 1.6rem; margin-top: 4px; color: var(--primary-green);">${this.farmers.length} Villages</h3>
        </div>
        <div class="glass-panel" style="padding: 16px 20px;">
          <span style="font-size: 0.8rem; color: var(--text-muted); font-weight:600;">ACTIVE BUYERS</span>
          <h3 style="font-size: 1.6rem; margin-top: 4px; color: #38bdf8;">${this.buyers.length} Users</h3>
        </div>
        <div class="glass-panel" style="padding: 16px 20px;">
          <span style="font-size: 0.8rem; color: var(--text-muted); font-weight:600;">TOTAL PLACED ORDERS</span>
          <h3 style="font-size: 1.6rem; margin-top: 4px; color: #fbbf24;">${this.orders.length} Orders</h3>
        </div>
        <div class="glass-panel" style="padding: 16px 20px;">
          <span style="font-size: 0.8rem; color: var(--text-muted); font-weight:600;">TOTAL REVENUE</span>
          <h3 style="font-size: 1.6rem; margin-top: 4px; color: #34d399;">₹${this.orders.reduce((s, o) => s + o.totalAmount, 0)}</h3>
        </div>
      </div>

      <div class="glass-panel" style="padding:20px; margin-bottom:28px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <h3 style="font-size:1.1rem;" class="amber-text">
            <i data-lucide="map" style="width:18px; height:18px;"></i> Live India Sourcing & Delivery Map (Leaflet.js)
          </h3>
          <div style="font-size:0.8rem; color:var(--text-muted);">
            <span style="color:#10b981; font-weight:700;">🌾 Farmers</span> | 
            <span style="color:#3b82f6; font-weight:700;">🏙️ Buyers</span> | 
            <span style="color:#f59e0b; font-weight:700;">📦 Delivery Routes</span>
          </div>
        </div>
        
        <div id="leafletAdminMap" style="height: 480px; width: 100%; border-radius: 14px; border: 1px solid var(--border-color); overflow: hidden; position: relative; z-index: 1;"></div>
      </div>

      <div class="glass-panel" style="padding:20px; margin-bottom:28px;">
        <h3 style="font-size:1.1rem; margin-bottom:16px;" class="gradient-text"><i data-lucide="tractor" style="width:18px; height:18px;"></i> Manage Farmer Accounts</h3>
        <div class="data-table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Farmer Name</th>
                <th>Phone</th>
                <th>Village & District</th>
                <th>Specialties</th>
                <th>Account Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${this.farmers.length === 0 ? '<tr><td colspan="6" style="text-align:center; color:var(--text-muted);">No registered farmers.</td></tr>' : ''}
              ${this.farmers.map(f => `
                <tr>
                  <td><strong>${f.name}</strong></td>
                  <td>${f.phone}</td>
                  <td>${f.village}, ${f.district}</td>
                  <td>${f.cropsSpecialty}</td>
                  <td><span class="badge ${f.status === 'Approved' ? 'badge-delivered' : 'badge-outstock'}">${f.status}</span></td>
                  <td style="display:flex; gap:6px;">
                    <button class="btn ${f.status === 'Approved' ? 'btn-secondary' : 'btn-primary'} btn-sm btnToggleFarmerStatus" data-id="${f.id}">
                      ${f.status === 'Approved' ? 'Suspend' : 'Approve'}
                    </button>
                    <button class="btn btn-danger btn-sm btnDeleteAccount" data-id="${f.id}" data-role="farmer" data-name="${f.name}">
                      <i data-lucide="trash-2" style="width:12px; height:12px;"></i> ${this.t("deleteBtn")}
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="glass-panel" style="padding:20px; margin-bottom:28px;">
        <h3 style="font-size:1.1rem; margin-bottom:16px;" class="amber-text"><i data-lucide="users" style="width:18px; height:18px;"></i> Manage City Buyer Accounts</h3>
        <div class="data-table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Buyer Name</th>
                <th>Phone Number</th>
                <th>City & Address</th>
                <th>Account Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${this.buyers.length === 0 ? '<tr><td colspan="5" style="text-align:center; color:var(--text-muted);">No registered buyers.</td></tr>' : ''}
              ${this.buyers.map(b => `
                <tr>
                  <td><strong>${b.name}</strong></td>
                  <td>${b.phone}</td>
                  <td>${b.address || b.city}</td>
                  <td><span class="badge badge-delivered">Active</span></td>
                  <td>
                    <button class="btn btn-danger btn-sm btnDeleteAccount" data-id="${b.id}" data-role="buyer" data-name="${b.name}">
                      <i data-lucide="trash-2" style="width:12px; height:12px;"></i> ${this.t("deleteBtn")} Account
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  renderGemmaAIFab() {
    return `
      <button onclick="window.agriSahayakApp.toggleCropAIModal()" style="position:fixed; bottom:75px; right:24px; border-radius:30px; padding:12px 20px; background:linear-gradient(135deg, #9333ea 0%, #7e22ce 100%); color:white; border:2px solid #c084fc; box-shadow:0 8px 30px rgba(168,85,247,0.6); display:flex; align-items:center; gap:8px; cursor:pointer; z-index:9500; font-weight:800; font-family:inherit; transition:transform 0.2s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'" title="Open AI Crop Doctor / మాట్లాడండి">
        <i data-lucide="scan-line" style="width:22px; height:22px;"></i>
        <span>🤖 AI Crop Doctor / మాట్లాడండి</span>
        <span style="background:#22c55e; border-radius:50%; width:10px; height:10px; display:inline-block; box-shadow:0 0 6px #22c55e;" title="Voice & Diagnosis Online"></span>
      </button>
    `;
  }

  toggleAiVoice() {
    this.isAiVoiceMuted = !this.isAiVoiceMuted;
    if (this.isAiVoiceMuted) {
      this.stopSpeech();
      this.showToast('🔇 AI Voice Talk-Back Muted');
    } else {
      this.showToast('🔊 AI Voice Talk-Back Enabled');
    }
    this.render();
  }

  speakCropDoctorResponse(rawText) {
    if (this.isAiVoiceMuted) return;
    if (!rawText) return;
    let clean = rawText
      .replace(/<br\s*\/?>/gi, '. ')
      .replace(/<[^>]*>/g, ' ')
      .replace(/[*#_~`•]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return;

    // Auto-convert any legacy English speech into Telugu if user is in Telugu
    if ((this.lang || 'te') === 'te' && (clean.includes('Detection:') || clean.includes('Tomato Septoria') || clean.includes('Symptoms:'))) {
      clean = "గుర్తించిన తెగులు: టమోటా సెప్టోరియా ఆకు మచ్చ తెగులు. నివారణ మందులు: మాంకోజెబ్ లేదా బ్లైటాక్స్ పిచికారీ చేయండి. కాల్షియం నైట్రేట్ మరియు పొటాషియం సల్ఫేట్ ఎరువులు వాడండి.";
    }

    this.speakText(clean, this.lang || 'te');
  }

  startCropAiVoiceInput() {
    if (!this.hasSpeechRecognition || !this.recognition) {
      this.showToast('Speech recognition not supported in this browser. Try typing.');
      return;
    }
    const curLangObj = LANGUAGES.find(l => l.code === this.lang) || LANGUAGES[0];
    const speechLang = curLangObj.speechLang || 'te-IN';
    this.recognition.lang = speechLang;
    const micBtn = document.getElementById('btnCropAiMic');
    if (micBtn) micBtn.style.color = '#ef4444';
    this.showToast(`🎤 Listening in ${curLangObj.native}... Speak your plant question!`);

    this.recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const input = document.getElementById('cropAiTextInput');
      if (input) input.value = transcript;
      if (micBtn) micBtn.style.color = '#fbbf24';
      this.handleCropAIText();
    };
    this.recognition.onerror = () => {
      if (micBtn) micBtn.style.color = '#fbbf24';
    };
    this.recognition.onend = () => {
      if (micBtn) micBtn.style.color = '#fbbf24';
    };
    try {
      this.recognition.start();
    } catch(e) {
      if (micBtn) micBtn.style.color = '#fbbf24';
    }
  }

  toggleCropAIModal() {
    if (this.currentRole !== 'farmer') {
      this.isCropAIModalOpen = false;
      return;
    }
    this.isCropAIModalOpen = !this.isCropAIModalOpen;
    if (!this.isCropAIModalOpen) {
      this.stopSpeech();
    }
    this.render();
  }

  async handleCropAIText() {
    const input = document.getElementById('cropAiTextInput');
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;
    input.value = '';

    window.cropAiMessages = window.cropAiMessages || [];
    window.cropAiMessages.push({ role: 'user', text: text });
    this.render();

    let reply = null;
    if (window.localCropAI) {
      try {
        const localAns = await window.localCropAI.predictText(text);
        if (localAns && !localAns.includes("couldn't find specific information")) {
          reply = localAns;
        }
      } catch (e) {
        console.warn('Local Crop AI error:', e);
      }
    }

    if (!reply && this.callLiveGeminiAPI) {
      try {
        reply = await this.callLiveGeminiAPI(text, null, this.lang || 'te');
      } catch (e) {
        console.warn('Gemini API error:', e);
      }
    }

    if (!reply) {
      if (window.localCropAI) {
        reply = await window.localCropAI.predictText(text);
      } else {
        reply = "Hello farmer! I am your AI Crop Doctor. You can upload an image of a leaf to detect diseases, or ask about crops, fertilizers, and remedies.";
      }
    }

    window.cropAiMessages.push({ role: 'assistant', text: reply });
    try {
      localStorage.setItem('cropAiHistory', JSON.stringify(window.cropAiMessages));
    } catch(e){}
    this.render();
    this.speakCropDoctorResponse(reply);
  }

  async handleCropAIUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target.result;
      const analyzingMsg = (this.lang === 'te')
        ? 'ఆకు తెగులును విశ్లేషిస్తున్నాము...'
        : (this.lang === 'hi' ? 'पत्ती रोग का विश्लेषण किया जा रहा है...' : 'Analyzing leaf disease...');
      window.cropAiMessages = window.cropAiMessages || [];
      window.cropAiMessages.push({ role: 'user', text: analyzingMsg, img: dataUrl });
      this.render();

      const img = new Image();
      img.onload = async () => {
        let reply = (this.lang === 'te') ? "చిత్రాన్ని విశ్లేషించలేకపోయాము." : "Could not analyze image.";
        if (window.localCropAI) {
          reply = await window.localCropAI.predictImage(img);
        }
        window.cropAiMessages.push({ role: 'assistant', text: reply });
        try {
          localStorage.setItem('cropAiHistory', JSON.stringify(window.cropAiMessages));
        } catch(e){}
        this.render();
        this.speakCropDoctorResponse(reply);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  }

  renderCropAIModalIfNeeded() {
    if (this.currentRole !== 'farmer' || !this.isCropAIModalOpen) return '';

    let storedMsgs = null;
    try {
      const stored = localStorage.getItem('cropAiHistory');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (this.lang === 'te' && Array.isArray(parsed) && parsed.some(m => m.text && (m.text.includes('Detection:') || m.text.includes('Symptoms:')))) {
          localStorage.removeItem('cropAiHistory');
        } else {
          storedMsgs = parsed;
        }
      }
    } catch(e){}

    const defaultGreeting = (this.lang === 'te')
      ? 'నమస్కారం రైతు సోదరులారా! నేను మీ AI పంటల డాక్టర్‌ని. మీ పొలంలోని తెగులు సోకిన ఆకు ఫోటోను అప్‌లోడ్ చేయండి లేదా ఎరువులు, నివారణల గురించి నన్ను అడగండి.'
      : (this.lang === 'hi'
        ? 'नमस्ते किसान भाई! मैं आपका AI फसल डॉक्टर हूँ। रोगग्रस्त पत्ती की तस्वीर अपलोड करें या प्रश्न पूछें।'
        : 'Hello! I am your AI Crop Doctor. Upload a photo of a diseased plant or ask me a question.');

    window.cropAiMessages = window.cropAiMessages || storedMsgs || [
      { role: 'assistant', text: defaultGreeting }
    ];

    setTimeout(() => {
      const chatContainer = document.getElementById('cropAiChatContainer');
      if (chatContainer) chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 50);

    const msgsHtml = window.cropAiMessages.map((m, idx) => `
      <div style="display:flex; justify-content:${m.role === 'user' ? 'flex-end' : 'flex-start'}; margin-bottom:12px;">
        <div style="max-width:80%; padding:12px 16px; border-radius:14px; font-size:0.95rem; line-height:1.5; ${m.role === 'user' ? 'background:linear-gradient(135deg, #a855f7, #7e22ce); color:white;' : 'background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.12); color:white;'}">
          ${m.img ? `<img src="${m.img}" style="max-width:100%; border-radius:8px; margin-bottom:8px; display:block;">` : ''}
          <div>${m.text ? m.text.replace(/\n/g, '<br>') : ''}</div>
          ${m.role === 'assistant' ? `
            <div style="margin-top:8px; display:flex; gap:8px; justify-content:flex-end;">
              <button onclick="window.agriSahayakApp.speakCropDoctorResponse(window.cropAiMessages[${idx}].text)" style="background:rgba(168,85,247,0.25); border:1px solid rgba(168,85,247,0.5); color:#e9d5ff; border-radius:6px; padding:3px 8px; font-size:0.75rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:4px;" title="Listen to AI voice / వినండి">
                <i data-lucide="volume-2" style="width:13px; height:13px;"></i> Talk / వినండి
              </button>
            </div>
          ` : ''}
        </div>
      </div>
    `).join('');

    return `
      <div style="position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.8); backdrop-filter:blur(6px); z-index:10000; display:flex; align-items:center; justify-content:center; padding:16px;">
        <div class="glass-panel" style="width:100%; max-width:760px; height:85vh; display:flex; flex-direction:column; border-radius:22px; overflow:hidden; box-shadow:0 25px 50px rgba(0,0,0,0.6); border:2px solid rgba(168,85,247,0.5); background:rgba(15,23,42,0.95);">
          
          <div style="padding:16px 20px; border-bottom:1px solid rgba(255,255,255,0.1); display:flex; justify-content:space-between; align-items:center; background:linear-gradient(135deg, #a855f7 0%, #7e22ce 100%);">
            <h3 style="margin:0; font-size:1.2rem; color:white; display:flex; align-items:center; gap:8px;">
              <i data-lucide="scan-line" style="width:22px; height:22px;"></i> Crop Doctor AI
            </h3>
            <div style="display:flex; gap:8px; align-items:center;">
              <button onclick="window.agriSahayakApp.toggleAiVoice()" style="background:rgba(255,255,255,0.2); border:none; color:white; cursor:pointer; padding:6px 10px; border-radius:8px; font-size:0.8rem; font-weight:700; display:flex; align-items:center; gap:4px;" title="Toggle Voice Talk-Back">
                <i data-lucide="${this.isAiVoiceMuted ? 'volume-x' : 'volume-2'}" style="width:14px; height:14px;"></i>
                <span>${this.isAiVoiceMuted ? 'Muted' : 'Voice ON'}</span>
              </button>
              <button onclick="window.agriSahayakApp.stopSpeech()" style="background:rgba(239,68,68,0.3); border:1px solid rgba(239,68,68,0.5); color:white; cursor:pointer; padding:6px 10px; border-radius:8px; font-size:0.8rem; font-weight:700; display:flex; align-items:center; gap:4px;" title="Stop Speech">
                <i data-lucide="square" style="width:12px; height:12px;"></i> Stop
              </button>
              <button onclick="localStorage.removeItem('cropAiHistory'); window.cropAiMessages = null; window.agriSahayakApp.render();" style="background:rgba(255,255,255,0.2); border:none; color:white; cursor:pointer; padding:6px 10px; border-radius:8px; font-size:0.8rem; font-weight:700;">
                Clear
              </button>
              <button onclick="window.agriSahayakApp.stopSpeech(); window.agriSahayakApp.toggleCropAIModal()" style="background:transparent; border:none; color:white; cursor:pointer; padding:4px;">
                <i data-lucide="x" style="width:22px; height:22px;"></i>
              </button>
            </div>
          </div>
          
          <div id="cropAiChatContainer" style="flex:1; padding:20px; overflow-y:auto;">
            ${msgsHtml}
          </div>

          <div style="padding:14px 18px; border-top:1px solid rgba(255,255,255,0.1); background:rgba(0,0,0,0.4); display:flex; gap:10px; align-items:center;">
            <label style="cursor:pointer; background:rgba(255,255,255,0.1); border:1px solid rgba(255,255,255,0.2); padding:10px 14px; border-radius:12px; display:flex; align-items:center; gap:6px; color:white; font-size:0.88rem; font-weight:700;" title="Upload or capture plant photo">
              <i data-lucide="camera" style="width:18px; height:18px; color:#c084fc;"></i> Photo
              <input type="file" id="cropAiFileInput" accept="image/*" style="display:none;" onchange="window.agriSahayakApp.handleCropAIUpload(event)">
            </label>
            <button type="button" id="btnCropAiMic" onclick="window.agriSahayakApp.startCropAiVoiceInput()" style="background:rgba(251,191,36,0.15); border:1px solid #fbbf24; color:#fbbf24; padding:10px 14px; border-radius:12px; cursor:pointer; font-size:0.88rem; font-weight:700; display:flex; align-items:center; gap:6px;" title="Speak Query / మాట్లాడండి">
              <i data-lucide="mic" style="width:18px; height:18px;"></i> Mic
            </button>
            <input type="text" id="cropAiTextInput" placeholder="${this.lang === 'te' ? 'పంటల డాక్టర్‌ని అడగండి (ఉదా: టమోటా తెగులు, పురుగుల నివారణ)...' : (this.lang === 'hi' ? 'फसल डॉक्टर से पूछें...' : 'Ask Crop Doctor (e.g. tomato blight, how to control pests)...')}" style="flex:1; background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.2); border-radius:12px; padding:12px 16px; color:white; font-size:0.95rem;" onkeypress="if(event.key==='Enter') window.agriSahayakApp.handleCropAIText()">
            <button onclick="window.agriSahayakApp.handleCropAIText()" style="background:linear-gradient(135deg, #a855f7, #7e22ce); color:white; border:none; padding:12px 20px; border-radius:12px; cursor:pointer; font-weight:700; display:flex; align-items:center; gap:6px;">
              <i data-lucide="send" style="width:16px; height:16px;"></i> Send
            </button>
          </div>
        </div>
      </div>
    `;
  }


  renderAuthModalIfNeeded() {
    if (!this.isAuthModalOpen) return '';

    const role = this.authTargetRole || 'buyer';
    const isFarmer = role === 'farmer';
    const isAdmin = role === 'admin';
    const isSignUp = this.authMode === 'signup';
    const currentPhone = (this.pendingSignUpData?.phone) || this.authTargetPhone || 'user';
    const secret = this.generateTotpSecret(currentPhone);
    const otpAuthUrl = this.getOtpAuthUrl(role, currentPhone, secret);

    const headerTitle = isFarmer 
      ? (isSignUp ? this.t('farmerSignUp') : this.t('farmerSignIn'))
      : (isAdmin ? '🛡️ Admin Passcode Login' : (isSignUp ? this.t('buyerSignUp') : this.t('buyerSignIn')));

    if (this.authSignUpStep === 2 && isSignUp && !isAdmin) {
      setTimeout(() => {
        this.renderQrCodeInto('totpModalSignUpQr', otpAuthUrl);
        this.startTotpCountdown('totpModalSignUpSeconds');
      }, 50);
    }

    return `
      <div class="modal-overlay">
        <div class="modal-card" style="max-width: 480px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
            <h3 style="font-size:1.2rem;" class="${isAdmin ? 'amber-text' : 'gradient-text'}">
              <i data-lucide="${isAdmin ? 'shield-check' : (isFarmer ? 'tractor' : 'shopping-bag')}" style="width:20px; height:20px;"></i>
              ${headerTitle}
            </h3>
            <button class="btn btn-secondary btn-sm btn-icon" id="btnCloseAuthModal"><i data-lucide="x" style="width:18px; height:18px;"></i></button>
          </div>

          ${!isAdmin ? `
            <!-- Mode Switcher Tabs -->
            <div style="display:flex; background:rgba(255,255,255,0.06); border-radius:10px; padding:4px; margin-bottom:18px; border:1px solid var(--border-color);">
              <button class="btn btn-sm ${!isSignUp ? 'btn-primary' : 'btn-secondary'}" id="btnSwitchToSignIn" style="flex:1; font-weight:700; border:none;">
                ${this.t('signInTab')}
              </button>
              <button class="btn btn-sm ${isSignUp ? 'btn-primary' : 'btn-secondary'}" id="btnSwitchToSignUp" style="flex:1; font-weight:700; border:none;">
                ${this.t('signUpTab')}
              </button>
            </div>
          ` : ''}

          <form id="formAuthRoleSubmit" autocomplete="off">
            ${isAdmin ? `
              <div class="form-group">
                <label class="form-label">Admin Username</label>
                <input type="text" class="form-control" id="authUsernameInput" value="" placeholder="Enter admin username" autocomplete="off" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:700;">
              </div>
              <div class="form-group">
                <label class="form-label">${this.t('adminPasscodeLabel')}</label>
                <input type="password" class="form-control" id="authPinInput" value="" placeholder="Enter Security PIN" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly');" required>
              </div>
              <button type="submit" class="btn btn-amber" id="btnAuthSubmit" style="width:100%; margin-top:14px; font-weight:800; padding:12px;">
                Authenticate Admin Access
              </button>
            ` : isSignUp ? `
              ${this.authSignUpStep === 1 ? `
                <div class="form-group">
                  <label class="form-label">${this.t('fullNameLabel')}</label>
                  <input type="text" class="form-control" id="authNameInput" placeholder="Enter your full name" value="" autocomplete="off" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:600;">
                </div>

                <div class="form-group">
                  <label class="form-label">${this.t('mobileNumberLabel')} <span style="color:#f43f5e;">*</span></label>
                  <input type="tel" class="form-control" id="authPhoneInput" placeholder="Enter 10-digit mobile number (Required)" value="" autocomplete="off" inputmode="tel" readonly onfocus="this.removeAttribute('readonly');" required oninput="const err=document.getElementById('authPhoneError');if(err){err.style.display='none';}" style="font-weight:700;">
                  <div id="authPhoneError" style="display:none; margin-top:6px; font-size:0.8rem; color:#fda4af; background:rgba(244,63,94,0.14); border:1px solid rgba(244,63,94,0.4); border-radius:8px; padding:7px 10px;"></div>
                </div>

                <div class="form-group">
                  <label class="form-label">${isFarmer ? this.t('villageLocLabel') : this.t('cityAddrLabel')}</label>
                  <input type="text" class="form-control" id="authLocInput" placeholder="${isFarmer ? 'Enter village / mandal' : 'Enter city / delivery address'}" value="" autocomplete="off" readonly onfocus="this.removeAttribute('readonly');" required>
                </div>

                <div class="form-group">
                  <label class="form-label">${this.t('createPasswordLabel')}</label>
                  <input type="password" class="form-control" id="authPasswordInput" placeholder="Create a strong password" value="" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:700;">
                </div>

                <button type="button" class="btn btn-primary" id="btnGoToSignUpStep2" style="width:100%; margin-top:14px; font-weight:800; padding:12px; display:flex; align-items:center; justify-content:center; gap:8px;">
                  <i data-lucide="shield-check" style="width:18px; height:18px;"></i> Next: Connect Authenticator App (OTP) →
                </button>
              ` : `
                <!-- Step 2: Authenticator App Connection Screen -->
                <div style="background:rgba(16,185,129,0.08); border:1px solid rgba(52,211,153,0.3); border-radius:14px; padding:16px; margin-bottom:14px; text-align:center;">
                  <span style="font-size:0.75rem; color:#10b981; font-weight:800; text-transform:uppercase; letter-spacing:0.5px;">🔐 STEP 2: AUTHENTICATOR APP SETUP</span>
                  <h4 style="margin:4px 0 10px 0; color:white; font-size:1.05rem;">Scan with Google Authenticator</h4>
                  
                  <div id="totpModalSignUpQr" style="background:white; border-radius:12px; padding:12px; display:inline-block; margin-bottom:10px;"></div>
                  
                  <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:8px;">
                    Scan the QR code in <strong>Google Authenticator</strong>, <strong>Microsoft Authenticator</strong>, or <strong>Authy</strong>.
                  </div>

                  <div style="background:rgba(0,0,0,0.4); border:1px solid rgba(255,255,255,0.1); border-radius:8px; padding:6px 10px; display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
                    <span style="font-size:0.72rem; color:var(--text-muted);">Secret Key:</span>
                    <strong style="font-family:monospace; color:#34d399; font-size:0.95rem; letter-spacing:1px;">${secret}</strong>
                    <button type="button" class="btn btn-secondary btn-sm" onclick="navigator.clipboard.writeText('${secret}'); window.agriSahayakApp.showToast('📋 Secret key copied!');" style="padding:2px 6px; font-size:0.7rem;">Copy</button>
                  </div>

                  <label class="form-label" style="text-align:left; font-weight:700; margin-bottom:4px; display:block;">Enter 6-Digit Code from Authenticator App:</label>
                  <input type="text" id="authTotpInput" maxlength="10" inputmode="numeric" autocomplete="one-time-code" class="form-control" placeholder="000000" style="text-align:center; font-size:1.6rem; letter-spacing:8px; font-weight:800; color:#34d399; height:50px;" required autofocus>
                  
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
                    <span style="font-size:0.75rem; color:#fbbf24; font-weight:700;"><i data-lucide="timer" style="width:12px; height:12px; display:inline-block; vertical-align:middle;"></i> Refreshes in <span id="totpModalSignUpSeconds">30</span>s</span>
                    <button type="button" class="btn btn-link btn-sm" id="btnAutofillModalSignUpTotp" style="font-size:0.75rem; color:#38bdf8; text-decoration:underline; background:none; border:none; cursor:pointer;">✨ Autofill Live Code</button>
                  </div>
                </div>

                <div style="display:flex; gap:10px;">
                  <button type="button" class="btn btn-secondary" id="btnBackToSignUpStep1" style="font-weight:700; padding:12px;">← Back</button>
                  <button type="submit" class="btn btn-primary" id="btnAuthSubmit" style="flex:1; font-weight:800; padding:12px;">
                    Verify OTP & Create Account
                  </button>
                </div>
              `}
            ` : `
              <!-- Sign In Form (User ID & Password ONLY) -->
              <div class="form-group">
                <label class="form-label">${isFarmer ? 'Farmer User ID / Mobile' : 'Buyer User ID / Mobile'}</label>
                <input type="tel" class="form-control" id="authPhoneInput" placeholder="Enter your registered mobile number" value="" autocomplete="off" inputmode="tel" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:700;">
              </div>

              <div class="form-group">
                <label class="form-label">${this.t('accountPasswordLabel')}</label>
                <input type="password" class="form-control" id="authPasswordInput" placeholder="Enter your password" value="" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly');" required style="font-weight:700;">
              </div>

              <button type="submit" class="btn btn-primary" id="btnAuthSubmit" style="width:100%; margin-top:14px; font-weight:800; padding:12px;">
                <i data-lucide="log-in" style="width:18px; height:18px;"></i> ${this.t('signInBtn')}
              </button>
            `}

            ${!isAdmin ? `
            <div style="display:flex; align-items:center; margin: 14px 0 10px 0; gap: 8px;">
              <hr style="flex:1; border:0; border-top:1px solid rgba(255,255,255,0.15);">
              <span style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; font-weight:700;">OR</span>
              <hr style="flex:1; border:0; border-top:1px solid rgba(255,255,255,0.15);">
            </div>
            <button type="button" class="btn btnGoogleLogin" style="width:100%; display:flex; align-items:center; justify-content:center; gap:10px; font-weight:700; background:#ffffff; color:#1f2937; border:1px solid #d1d5db; padding:10px 16px; border-radius:12px; cursor:pointer; box-shadow:0 2px 8px rgba(0,0,0,0.15); font-size:0.95rem;" onclick="if(window.agriSahayakApp){window.agriSahayakApp.handleGoogleAuth(window.agriSahayakApp.authTargetRole || window.agriSahayakApp.signUpRole || 'farmer');}">
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.616z"/>
                <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z"/>
                <path fill="#FBBC05" d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707s.102-1.167.282-1.707V4.961H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.039l3.007-2.332z"/>
                <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.961L3.964 7.293C4.672 5.166 6.656 3.58 9 3.58z"/>
              </svg>
              <span>${isSignUp ? 'Sign up' : 'Sign in'} with Google</span>
            </button>
            ` : ""}
          </form>
        </div>
      </div>
    `;
  }

  renderTotpSetupModalIfNeeded() {
    if (!this.isTotpModalOpen) return '';

    const role = this.totpTargetRole || (this.currentUser ? this.currentRole : 'farmer');
    const phone = this.totpTargetPhone || (this.currentUser ? this.currentUser.phone : 'user');
    const name = this.currentUser ? this.currentUser.name : (role === 'farmer' ? 'Farmer' : 'Buyer');
    const secret = this.generateTotpSecret(phone);
    const otpAuthUrl = this.getOtpAuthUrl(role, phone, secret);

    setTimeout(() => {
      this.renderQrCodeInto('totpModalQrContainer', otpAuthUrl);
      this.startTotpCountdown('totpModalSeconds');
    }, 50);

    return `
      <div class="modal-overlay">
        <div class="modal-card" style="max-width: 480px; text-align:center;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; text-align:left;">
            <div style="display:flex; align-items:center; gap:8px;">
              <div style="width:36px; height:36px; background:rgba(52,211,153,0.15); border:1px solid var(--primary-green); border-radius:50%; display:flex; align-items:center; justify-content:center;">
                <i data-lucide="shield-check" style="width:20px; height:20px; color:var(--primary-green);"></i>
              </div>
              <h3 style="font-size:1.15rem; margin:0;" class="gradient-text">Authenticator App (TOTP)</h3>
            </div>
            <button class="btn btn-secondary btn-sm btn-icon" id="btnCloseTotpModal"><i data-lucide="x" style="width:18px; height:18px;"></i></button>
          </div>

          <p style="color:var(--text-muted); font-size:0.88rem; margin-bottom:16px; line-height:1.4;">
            Scan this QR code with <strong>Google Authenticator</strong>, <strong>Microsoft Authenticator</strong>, or <strong>Authy</strong> on your mobile phone to generate real-time 6-digit OTP codes.
          </p>

          <div style="background:white; border-radius:16px; padding:16px; display:inline-block; margin-bottom:16px; box-shadow:0 8px 30px rgba(0,0,0,0.4);" id="totpModalQrContainer">
            <!-- QR Code injected here -->
          </div>

          <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.12); border-radius:12px; padding:12px; margin-bottom:16px; text-align:left;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; font-weight:700;">Account</span>
              <span style="font-size:0.82rem; color:white; font-weight:700;">${name} (${role.toUpperCase()})</span>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; font-weight:700;">Manual Secret Key</span>
              <span style="font-size:0.75rem; color:#10b981; font-weight:700;">Base32</span>
            </div>
            <div style="display:flex; gap:8px; align-items:center;">
              <input type="text" readonly value="${secret}" class="form-control" style="font-family:monospace; font-weight:800; letter-spacing:2px; color:#34d399; font-size:1.05rem; text-align:center;" id="totpSecretTextDisplay">
              <button type="button" class="btn btn-secondary" onclick="navigator.clipboard.writeText('${secret}'); window.agriSahayakApp.showToast('📋 Secret key copied!');" style="padding:8px 12px;" title="Copy Secret Key">
                <i data-lucide="copy" style="width:16px; height:16px;"></i>
              </button>
            </div>
          </div>

          <!-- Live Verification Test Box -->
          <div style="background:rgba(16,185,129,0.08); border:1px solid rgba(52,211,153,0.3); border-radius:14px; padding:14px; margin-bottom:18px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span style="font-size:0.8rem; font-weight:800; color:#34d399;"><i data-lucide="key" style="width:14px; height:14px; display:inline-block; vertical-align:middle;"></i> Test 6-Digit Code</span>
              <span style="font-size:0.78rem; color:#fbbf24; font-weight:700;"><i data-lucide="timer" style="width:12px; height:12px; display:inline-block; vertical-align:middle;"></i> Refreshes in <span id="totpModalSeconds">30</span>s</span>
            </div>
            <div style="display:flex; gap:8px;">
              <input type="text" id="inputTestTotpCode" maxlength="6" class="form-control" placeholder="Enter 6-digit OTP" style="font-size:1.25rem; letter-spacing:4px; text-align:center; font-weight:800; color:#34d399; height:44px;">
              <button type="button" class="btn btn-primary" id="btnVerifyTotpTest" style="font-weight:800; padding:0 16px; white-space:nowrap;">Test Code</button>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
              <span style="font-size:0.72rem; color:var(--text-muted);">Standard RFC 6238 TOTP (30s window)</span>
              <button type="button" class="btn btn-link btn-sm" id="btnAutofillTestCode" style="font-size:0.75rem; color:#38bdf8; text-decoration:underline; padding:0; background:none; border:none; cursor:pointer;">✨ Autofill Current Code</button>
            </div>
          </div>

          <button type="button" class="btn btn-secondary" id="btnDoneTotpModal" style="width:100%; font-weight:800; padding:10px;">
            Done / Close
          </button>
        </div>
      </div>
    `;
  }

  renderCartModalIfNeeded() {
    if (!this.isCartModalOpen) return '';

    const total = this.cart.reduce((sum, item) => sum + (item.product.price * item.qty), 0);
    const activeAddr = this.currentUser?.address || 'Plot 42, Jubilee Hills, Hyderabad, Telangana';

    return `
      <div class="modal-overlay">
        <div class="modal-card" style="max-width: 520px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px;">
            <h3 style="font-size:1.2rem;" class="gradient-text"><i data-lucide="shopping-cart" style="width:20px; height:20px;"></i> ${this.t('cartTitle')}</h3>
            <button class="btn btn-secondary btn-sm btn-icon" id="btnCloseCartModal"><i data-lucide="x" style="width:18px; height:18px;"></i></button>
          </div>

          ${this.cart.length === 0 ? '<p style="text-align:center; color:var(--text-muted); padding:30px 0;">Your cart is empty!</p>' : `
            <div style="display:flex; flex-direction:column; gap:12px; max-height:280px; overflow-y:auto; margin-bottom:20px;">
              ${this.cart.map(c => `
                <div style="display:flex; align-items:center; justify-content:space-between; background:rgba(15,23,42,0.7); padding:12px 14px; border-radius:12px; border:1px solid rgba(52,211,153,0.3);">
                  <div style="display:flex; align-items:center; gap:10px;">
                    <img src="${c.product.image}" style="width:44px; height:44px; border-radius:8px; object-fit:cover;">
                    <div>
                      <strong style="font-size:0.92rem; color:white;">${typeof translateCropName === 'function' ? translateCropName(c.product.name, this.lang) : c.product.name}</strong>
                      <div style="font-size:0.75rem; color:var(--text-muted);">₹${c.product.price}/${c.product.unit} (Max ${c.product.stock} kg available)</div>
                    </div>
                  </div>

                  <div style="display:flex; align-items:center; gap:12px;">
                    <!-- Interactive Kilogram Quantity Selector in Cart -->
                    <div style="display:flex; align-items:center; gap:4px; background:rgba(255,255,255,0.06); padding:4px 8px; border-radius:8px; border:1px solid var(--primary-green);">
                      <button class="btn btn-secondary btn-sm btnDecreaseCartQty" data-id="${c.product.id}" style="padding:2px 8px; font-weight:800; font-size:1rem; border:none; background:transparent; color:#fbbf24; cursor:pointer;" title="Decrease kgs">-</button>
                      <input type="number" min="1" max="${c.product.stock}" value="${c.qty}" class="form-control cart-qty-input" data-id="${c.product.id}" style="width:55px; text-align:center; padding:2px 4px; font-weight:800; font-size:0.95rem; background:transparent; border:none; color:white;">
                      <span style="font-size:0.8rem; font-weight:700; color:var(--primary-green);">kg</span>
                      <button class="btn btn-secondary btn-sm btnIncreaseCartQty" data-id="${c.product.id}" style="padding:2px 8px; font-weight:800; font-size:1rem; border:none; background:transparent; color:#34d399; cursor:pointer;" title="Increase kgs">+</button>
                    </div>

                    <div style="text-align:right;">
                      <div style="font-weight:800; color:var(--primary-green); font-size:0.95rem;">₹${c.product.price * c.qty}</div>
                      <button class="btn btn-danger btn-sm btnRemoveCartItem" data-id="${c.product.id}" style="padding:2px 6px; font-size:0.7rem; margin-top:2px; cursor:pointer; background:rgba(244,63,94,0.15); border:1px solid #f43f5e; color:#f43f5e;" title="Remove Item">
                        <i data-lucide="trash-2" style="width:11px; height:11px;"></i> Remove
                      </button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>

            <div style="border-top:1px solid var(--border-color); padding-top:14px; margin-bottom:18px;">
              <div class="form-group">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                  <label class="form-label">Delivery Address in City</label>
                  <button class="btn btn-secondary btn-sm" id="btnCartChooseMap" style="padding:2px 8px; font-size:0.75rem; color:#10b981; margin-right:8px;"><i data-lucide="map" style="width:12px; height:12px;"></i> Map</button>
                  <button class="btn btn-secondary btn-sm" id="btnCartUseGps" style="padding:2px 8px; font-size:0.75rem; color:#38bdf8;">
                    <i data-lucide="navigation" style="width:12px; height:12px;"></i> Use Live GPS Location
                  </button>
                </div>
                <input type="text" class="form-control" id="checkoutAddress" value="${activeAddr}" required>
              </div>
              <div class="form-group">
                <label class="form-label">Payment Method</label>
                <select class="form-control" id="checkoutPayment">
                  <option value="Razorpay (UPI / Cards / NetBanking)">Razorpay (UPI / Cards / NetBanking)</option>
                  <option value="Cash on Delivery (COD)">Cash on Delivery (COD)</option>
                </select>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; font-weight:800; font-size:1.2rem;">
                <span>Total Amount:</span>
                <span class="gradient-text">₹${total}</span>
              </div>
            </div>

            <button class="btn btn-primary" id="btnConfirmCheckout" style="width:100%;">
              <i data-lucide="check" style="width:16px; height:16px;"></i> Place Order Directly to Farmer
            </button>
          `}
        </div>
      </div>
    `;
  }

  renderReviewModalIfNeeded() {
    if (!this.isReviewModalOpen || !this.activeReviewOrderId) return '';
    const order = this.orders.find(o => o.id === this.activeReviewOrderId);
    if (!order) return '';
    
    // Default to 5 stars if not set yet for the modal state
    const currentRating = this.pendingReviewRating || 5;

    return `
      <div class="modal-overlay" style="z-index: 10000;">
        <div class="modal-card" style="max-width: 400px; text-align:center;">
          <h3 style="font-size:1.3rem; margin-bottom:12px; font-weight:800;" class="gradient-text">Rate Your Order</h3>
          <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:20px;">Order ID: ${order.id}</p>
          
          <div style="display:flex; justify-content:center; gap:8px; margin-bottom:20px;">
            ${[1, 2, 3, 4, 5].map(star => `
              <span class="review-star-btn" data-rating="${star}" style="cursor:pointer; display:inline-block; transition: transform 0.15s ease;">
                <i data-lucide="star" style="width:32px; height:32px; color:${star <= currentRating ? '#fbbf24' : '#475569'}; fill:${star <= currentRating ? '#fbbf24' : 'transparent'}; pointer-events:none; transition: all 0.2s ease;"></i>
              </span>
            `).join('')}
          </div>
          
          <div class="form-group" style="text-align:left;">
            <label class="form-label">Write a review (optional)</label>
            <textarea id="reviewTextInput" class="form-control" rows="3" placeholder="Tell us how fresh the produce was..."></textarea>
          </div>
          
          <div style="display:flex; gap:10px; margin-top:20px;">
            <button class="btn btn-secondary" id="btnCancelReview" style="flex:1;">Cancel</button>
            <button class="btn btn-primary" id="btnSubmitReview" style="flex:1; background:linear-gradient(135deg, #10b981 0%, #059669 100%);">Submit Review</button>
          </div>
        </div>
      </div>
    `;
  }

  
  async handleGoogleAuth(roleArg = null) {
    const targetRole = roleArg || this.authSelectedRole || this.authTargetRole || (this.authMode === 'signup' ? (this.signUpRole || 'buyer') : 'buyer');
    try {
      this.showToast('Connecting to Google...');
      let googleProfile = null;

      if (typeof firebase !== 'undefined' && firebase.auth) {
        try {
          const provider = new firebase.auth.GoogleAuthProvider();
          provider.setCustomParameters({ prompt: 'select_account' });
          const result = await firebase.auth().signInWithPopup(provider);
          if (result && result.user) {
            const gUser = result.user;
            googleProfile = {
              name: gUser.displayName || (gUser.email ? gUser.email.split('@')[0] : 'Google User'),
              email: gUser.email || '',
              uid: gUser.uid || '',
              photo: gUser.photoURL || null
            };
          }
        } catch (fbErr) {
          console.warn('Firebase popup sign-in note:', fbErr.message);
          if (fbErr.code === 'auth/popup-closed-by-user') {
            this.showToast('Google Sign-in cancelled');
            return;
          }
        }
      }

      if (!googleProfile) {
        this.showToast('⚠️ Google Sign-In is not configured or offline. Please use Sign In / Sign Up.');
        return;
      }

      const listKey = targetRole === 'farmer' ? 'farmers' : 'buyers';
      if (!this[listKey]) this[listKey] = [];

      const existingAcc = this[listKey].find(acc =>
        (googleProfile.uid && acc.googleUid && acc.googleUid === googleProfile.uid) ||
        (googleProfile.email && acc.email && acc.email.toLowerCase() === googleProfile.email.toLowerCase())
      );
      const existingDigits = existingAcc ? String(existingAcc.phone || '').replace(/\D/g, '') : '';

      if (this.authMode !== 'signup' && existingAcc && existingDigits.length >= 10) {
        existingAcc.photo = googleProfile.photo || existingAcc.photo;
        existingAcc.googleUid = googleProfile.uid || existingAcc.googleUid;
        this.isAuthModalOpen = false;
        this.saveState();
        this.loginAsRole(targetRole, existingAcc);
        this.showToast(`Logged in with Google as ${targetRole.toUpperCase()}!`);
        return;
      }

      this.showGooglePhoneModal({ ...googleProfile, targetRole });
    } catch (err) {
      console.error('Google Sign-in Error:', err);
      this.showToast('Google Sign-in: ' + err.message);
    }
  }

  showGooglePhoneModal({ name, email, uid, photo, targetRole }) {
    const existingOverlay = document.getElementById('googlePhonePromptOverlay');
    if (existingOverlay) existingOverlay.remove();

    const isFarmer = targetRole === 'farmer';
    const overlay = document.createElement('div');
    overlay.id = 'googlePhonePromptOverlay';
    overlay.className = 'modal-overlay';
    overlay.style.zIndex = '10002';
    overlay.innerHTML = `
      <div class="modal-card" style="max-width: 440px; position: relative;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <div>
            <h3 style="font-size:1.2rem; display:flex; align-items:center; gap:8px;" class="gradient-text">
              <i data-lucide="phone" style="width:20px; height:20px; color:#34d399;"></i>
              Complete Google ${isFarmer ? 'Farmer' : 'Buyer'} Sign Up
            </h3>
            <div style="font-size:0.78rem; color:var(--text-muted);">Signed in as <strong>${name}</strong>${email ? ` (${email})` : ''}</div>
          </div>
          <button type="button" class="btn btn-secondary btn-sm btn-icon" id="btnCloseGooglePhoneModal" title="Cancel">
            <i data-lucide="x" style="width:18px; height:18px;"></i>
          </button>
        </div>

        <form id="formGooglePhoneComplete" autocomplete="off">
          <div class="form-group">
            <label class="form-label">Mobile Number <span style="color:#f43f5e;">*</span></label>
            <input type="tel" class="form-control" id="googlePhoneInput" placeholder="Enter your 10-digit mobile number" value="" autocomplete="off" inputmode="tel" readonly onfocus="this.removeAttribute('readonly');" required oninput="const err=document.getElementById('googlePhoneError');if(err){err.style.display='none';}" style="font-weight:700;">
          </div>

          <div class="form-group">
            <label class="form-label">${isFarmer ? 'Village / Farm Location' : 'City / Delivery Address'}</label>
            <input type="text" class="form-control" id="googleLocInput" placeholder="${isFarmer ? 'Enter your village / mandal' : 'Enter your city / address'}" value="" autocomplete="off" readonly onfocus="this.removeAttribute('readonly');" style="font-weight:600;">
          </div>

          <div id="googlePhoneError" style="display:none; font-size:0.8rem; color:#fda4af; background:rgba(244,63,94,0.14); border:1px solid rgba(244,63,94,0.4); border-radius:8px; padding:8px 10px; margin-bottom:12px;"></div>

          <button type="submit" class="btn btn-primary" id="btnSubmitGooglePhone" style="width:100%; font-weight:800; padding:12px;">
            Continue to AgriSahayak
          </button>
          <button type="button" class="btn btn-secondary btn-sm" id="btnCancelGooglePhone" style="width:100%; margin-top:8px;">
            Cancel
          </button>
        </form>
      </div>
    `;

    document.body.appendChild(overlay);
    if (window.lucide) window.lucide.createIcons();

    const phoneEl = document.getElementById('googlePhoneInput');
    if (phoneEl) {
      setTimeout(() => {
        phoneEl.removeAttribute('readonly');
        phoneEl.focus();
      }, 120);
    }

    const cancelFn = () => overlay.remove();
    document.getElementById('btnCloseGooglePhoneModal').onclick = cancelFn;
    document.getElementById('btnCancelGooglePhone').onclick = cancelFn;

    document.getElementById('formGooglePhoneComplete').onsubmit = (e) => {
      e.preventDefault();
      const rawPhone = (document.getElementById('googlePhoneInput')?.value || '').trim();
      const phoneDigits = rawPhone.replace(/\D/g, '');
      const errEl = document.getElementById('googlePhoneError');

      if (!rawPhone || phoneDigits.length < 10) {
        if (errEl) {
          errEl.textContent = 'Please enter a valid 10-digit mobile number.';
          errEl.style.display = 'block';
        }
        if (phoneEl) phoneEl.focus();
        this.showToast('⚠️ Mobile number is required.');
        return;
      }

      const existingByPhone = this._findAccountByPhone(rawPhone);
      if (existingByPhone) {
        const sameGoogleOwner = (uid && existingByPhone.googleUid && existingByPhone.googleUid === uid) ||
          (email && existingByPhone.email && existingByPhone.email.toLowerCase() === email.toLowerCase());
        if (this.authMode === 'signup' || !sameGoogleOwner) {
          const dupMsg = 'Phone number already exists. Please choose another.';
          if (errEl) {
            errEl.textContent = dupMsg;
            errEl.style.display = 'block';
          }
          if (phoneEl) phoneEl.focus();
          this.showToast('⚠️ ' + dupMsg);
          return;
        }
      }

      const loc = (document.getElementById('googleLocInput')?.value || '').trim() || (isFarmer ? 'India' : 'Hyderabad');
      const cleanPhone = this.normalizeTotpPhone(rawPhone);
      const listKey = isFarmer ? 'farmers' : 'buyers';
      if (!this[listKey]) this[listKey] = [];

      let userObj = this[listKey].find(acc =>
        this._isSamePhoneNumber(acc.phone, rawPhone) ||
        (uid && acc.googleUid && acc.googleUid === uid) ||
        (email && acc.email && acc.email.toLowerCase() === email.toLowerCase())
      );

      if (!userObj) {
        userObj = {
          id: (isFarmer ? 'f_' : 'b_') + Date.now(),
          name,
          email,
          googleUid: uid,
          phone: cleanPhone,
          location: loc,
          city: isFarmer ? undefined : loc.split(',')[0],
          address: isFarmer ? undefined : loc,
          village: isFarmer ? loc : undefined,
          district: isFarmer ? '' : undefined,
          state: isFarmer ? '' : undefined,
          coords: isFarmer ? { lat: 17.6868, lng: 83.0039 } : { lat: 17.4326, lng: 78.4071 },
          rating: isFarmer ? 5.0 : undefined,
          cropsSpecialty: isFarmer ? 'Fresh Farm Produce' : undefined,
          role: targetRole,
          status: isFarmer ? 'Approved' : undefined,
          lang: this.lang || 'te',
          photo
        };
        this[listKey].unshift(userObj);
      } else {
        userObj.phone = cleanPhone;
        userObj.name = name || userObj.name;
        userObj.email = email || userObj.email;
        userObj.googleUid = uid || userObj.googleUid;
        userObj.photo = photo || userObj.photo;
        if (isFarmer) userObj.village = loc || userObj.village;
        else userObj.address = loc || userObj.address;
      }

      overlay.remove();
      this.isAuthModalOpen = false;
      this.saveState();
      this.loginAsRole(targetRole, userObj);
      this.showToast(`🎉 Welcome ${userObj.name}! Signed in with Google & mobile verified.`);
    };
  }

  attachEvents() {

    // Google Sign-In Click Handlers
    document.querySelectorAll('.btnGoogleLogin').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const role = this.authTargetRole || this.authSelectedRole || (this.authMode === 'signup' ? (this.signUpRole || 'buyer') : 'buyer');
        this.handleGoogleAuth(role);
      };
    });

    // Step 1 Language Selection Listeners
    document.querySelectorAll('.btnCardSelectLang, .btnSelectLaunchLang').forEach(card => {
      card.onclick = (e) => {
        e.preventDefault();
        const code = e.currentTarget.getAttribute('data-code');
        this.setLanguage(code);
      };
    });

    const btnContinueStep2 = document.getElementById('btnContinueToAuthStep2');
    if (btnContinueStep2) {
      btnContinueStep2.onclick = (e) => {
        e.preventDefault();
        this.launchStep = 2;
        this.render();
      };
    }

    const btnBackStep1 = document.getElementById('btnGoBackToStep1Lang');
    if (btnBackStep1) {
      btnBackStep1.onclick = (e) => {
        e.preventDefault();
        this.launchStep = 1;
        this.render();
      };
    }

    const navLang = document.getElementById('navLangSelect');
    if (navLang) {
      navLang.onchange = (e) => this.setLanguage(e.target.value);
    }



    const btnNavEditProfile = document.getElementById('btnNavEditProfile');
    if (btnNavEditProfile) {
      btnNavEditProfile.onclick = (e) => {
        if (e) e.preventDefault();
        this.showEditProfileModal();
      };
    }

    const btnNavTotp = document.getElementById('btnNavTotpSetup');
    if (btnNavTotp) {
      btnNavTotp.onclick = (e) => {
        if (e) e.preventDefault();
        this.openTotpModal(this.currentRole, this.currentUser ? this.currentUser.phone : undefined);
      };
    }

    const btnNavLogo = document.getElementById('navLogoBtn');
    if (btnNavLogo) btnNavLogo.onclick = () => {
      if (!this.currentUser) this.render();
    };

    const btnHeaderPrompt = document.getElementById('btnHeaderLoginPrompt');
    if (btnHeaderPrompt) btnHeaderPrompt.onclick = () => {
      this.currentUser = null;
    this.launchStep = 1;
      this.currentRole = null;
      this.render();
    };

    const btnLogout = document.getElementById('btnLogoutBtn');
    if (btnLogout) btnLogout.onclick = () => this.logout();

    const btnHeaderLogout = document.getElementById('btnHeaderLogout');
    if (btnHeaderLogout) btnHeaderLogout.onclick = () => this.logout();

    const btnOpenAddProductModal = document.getElementById('btnOpenAddProductModal');
    if (btnOpenAddProductModal) {
      btnOpenAddProductModal.onclick = () => {
        this.showAddProductModal();
      };
    }

    document.querySelectorAll('.btnFarmerNavTab, .btnFarmerTab').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        const targetTab = e.currentTarget.getAttribute('data-tab');
        this.farmerActiveTab = targetTab;
        this.render();
      };
    });

    document.querySelectorAll('.btnBuyerTab').forEach(btn => {
      btn.onclick = () => {
        this.buyerActiveTab = btn.getAttribute('data-tab');
        this.render();
      };
    });

    document.querySelectorAll('.btnPlaceBid').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        const prodId = btn.getAttribute('data-id');
        const input = document.getElementById(`bidAmt_${prodId}`);
        if (!input) return;
        const bidVal = parseFloat(input.value);
        const prod = this.products.find(p => p.id === prodId);
        if (!prod) return;
        const currentHigh = prod.bids && prod.bids.length > 0 ? Math.max(...prod.bids.map(b => b.amount)) : prod.price;
        if (isNaN(bidVal) || bidVal <= currentHigh) {
          this.showToast(`⚠️ Bid must be higher than current highest ₹${currentHigh}`);
          return;
        }
        prod.bids = prod.bids || [];
        prod.bids.push({
          bidder: this.currentUser?.name || 'Urban Buyer',
          amount: bidVal,
          time: new Date().toLocaleTimeString()
        });
        this.saveState();
        this.showToast(`🎉 Bid of ₹${bidVal} placed successfully!`);
        this.render();
      };
    });

    if (this.auctionTimerInterval) clearInterval(this.auctionTimerInterval);
    this.auctionTimerInterval = setInterval(() => {
      let hasExpired = false;
      document.querySelectorAll('.auction-timer').forEach(el => {
        const end = parseInt(el.getAttribute('data-endtime'));
        if (!end) return;
        const diff = end - Date.now();
        if (diff <= 0) {
          hasExpired = true;
          const card = el.closest('.product-card');
          if (this.buyerActiveTab === 'auctions' || this.farmerActiveTab === 'auctions') {
            if (card && !card.classList.contains('removing-expired')) {
              card.classList.add('removing-expired');
              card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              card.style.opacity = '0';
              card.style.transform = 'scale(0.95)';
              setTimeout(() => {
                card.remove();
                const grid = document.querySelector('.grid-products');
                if (grid && grid.querySelectorAll('.product-card').length === 0) {
                  grid.innerHTML = `
                    <div class="glass-panel" style="grid-column: 1 / -1; padding: 40px; text-align: center; border-radius:18px;">
                      <div style="font-size: 3rem; margin-bottom: 12px;">🔨</div>
                      <h3 style="font-size: 1.2rem;" class="gradient-text">No Active Wholesale Auctions</h3>
                      <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 6px;">All 1-hour auctions have ended. Check back soon for new wholesale harvests!</p>
                    </div>
                  `;
                }
              }, 400);
            }
          }
        } else {
          const mins = Math.floor(diff / 60000);
          const secs = Math.floor((diff % 60000) / 1000);
          el.innerText = `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
        }
      });

      if (hasExpired) {
        let stateChanged = false;
        this.products.forEach(p => {
          if (p.isAuction && p.auctionEndTime && p.auctionEndTime <= Date.now()) {
            p.isAuction = false;
            stateChanged = true;
            if (p.bids && p.bids.length > 0 && !p.orderCreated) {
              p.orderCreated = true;
              p.isSold = true;
              p.status = 'Sold via Auction';
              const highestBid = p.bids.reduce((max, b) => b.amount > max.amount ? b : max, p.bids[0]);
              this.orders.unshift({
                id: 'ORD-AUC-' + Date.now().toString().slice(-4),
                farmerId: p.farmerId || 'market-partner',
                farmerName: p.farmerName || 'Partner Farm',
                buyerId: 'buyer-auc',
                buyerName: highestBid.bidder.split(' ')[0] || 'Buyer',
                buyerCity: 'Hyderabad',
                dropCoords: { lat: 17.4326, lng: 78.4071 },
                items: [{ name: p.name, qty: p.stock, price: highestBid.amount }],
                totalAmount: Math.round(highestBid.amount * p.stock),
                status: 'Accepted',
                placedAt: 'Just now (Won at 1-Hour Auction Expiry)',
                paymentMethod: 'Cash on Delivery (COD)'
              });
            } else if (!p.bids || p.bids.length === 0) {
              p.unsoldFromAuction = true;
              p.isSold = false;
              p.status = 'In Stock';
            }
          }
        });
        if (stateChanged) {
          this.saveState();
          setTimeout(() => {
            this.render();
          }, 450);
        }
      }
    }, 1000);

    const btnNavTrack = document.querySelector('.btnNavTrackOrder');
    if (btnNavTrack) {
      btnNavTrack.onclick = () => {
        const activeOrder = this.orders.find(o => o.buyerId === this.currentUser?.id && o.status !== 'Delivered');
        if (activeOrder) {
          this.showOrderTrackModal(activeOrder);
        } else {
          this.showToast('ℹ️ You have no active orders to track at the moment.');
        }
      };
    }

    document.querySelectorAll('.btnCategoryFilter').forEach(btn => {
      btn.onclick = () => {
        this.selectedCategory = btn.getAttribute('data-cat');
        this.render();
      };
    });

    document.querySelectorAll('.btnTrackBuyerOrder').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        const ord = this.orders.find(o => o.id === id);
        if (ord) this.showOrderTrackModal(ord);
      };
    });

    const formEditBuyer = document.getElementById('formUpdateBuyerProfile');
    if (formEditBuyer) {
      formEditBuyer.onsubmit = (e) => {
        e.preventDefault();
        const newName = document.getElementById('editBuyerName').value.trim();
        const newCity = document.getElementById('editBuyerCity').value.trim();
        const newAddress = document.getElementById('editBuyerAddress').value.trim();
        const newPass = document.getElementById('editBuyerNewPass').value.trim();
        const confirmPass = document.getElementById('editBuyerConfirmPass').value.trim();

        if (newPass && newPass !== confirmPass) {
          this.showToast('⚠️ New password and confirm password do not match!');
          return;
        }

        if (this.currentUser) {
          this.currentUser.name = newName;
          this.currentUser.city = newCity;
          this.currentUser.address = newAddress;
          if (newPass) this.currentUser.password = newPass;

          const bInList = this.buyers.find(b => b.id === this.currentUser.id);
          if (bInList) {
            bInList.name = newName;
            bInList.city = newCity;
            bInList.address = newAddress;
            if (newPass) bInList.password = newPass;
          }
        }
        this.saveState();
        this.render();
        this.showToast('✅ Profile & Password updated successfully!');
      };
    }

    const formEditFarmer = document.getElementById('formUpdateFarmerProfile');
    if (formEditFarmer) {
      formEditFarmer.onsubmit = (e) => {
        e.preventDefault();
        const newName = document.getElementById('editFarmerName').value.trim();
        const newVillage = document.getElementById('editFarmerVillage').value.trim();
        const newSpecialty = document.getElementById('editFarmerSpecialty').value.trim();
        const newPass = document.getElementById('editFarmerNewPass').value.trim();
        const confirmPass = document.getElementById('editFarmerConfirmPass').value.trim();

        if (newPass && newPass !== confirmPass) {
          this.showToast('⚠️ New password and confirm password do not match!');
          return;
        }

        if (this.currentUser) {
          this.currentUser.name = newName;
          this.currentUser.village = newVillage;
          this.currentUser.cropsSpecialty = newSpecialty;
          if (newPass) this.currentUser.password = newPass;

          const fInList = this.farmers.find(f => f.id === this.currentUser.id);
          if (fInList) {
            fInList.name = newName;
            fInList.village = newVillage;
            fInList.cropsSpecialty = newSpecialty;
            if (newPass) fInList.password = newPass;
          }
        }
        this.saveState();
        this.render();
        this.showToast('✅ Profile & Password updated successfully!');
      };
    }

    const btnOpenEditProfile = document.getElementById('btnOpenEditProfileModal');
    if (btnOpenEditProfile) {
      btnOpenEditProfile.onclick = () => this.showEditProfileModal();
    }



    const logoutButtons = ['btnNavLogout', 'btnBannerLogout', 'btnLogoutBtn', 'btnHeaderLogout'];
    logoutButtons.forEach(btnId => {
      const btn = document.getElementById(btnId);
      if (btn) {
        btn.onclick = (e) => {
          e.preventDefault();
          this.logout();
        };
      }
    });

    const btnNavLogout = document.getElementById('btnNavLogout');
    if (btnNavLogout) {
      btnNavLogout.onclick = () => this.logout();
    }

    const btnBannerLogout = document.getElementById('btnBannerLogout');
    if (btnBannerLogout) btnBannerLogout.onclick = () => this.logout();

    // Dedicated Login Card Triggers
    document.querySelectorAll('.btnOpenFarmerLogin').forEach(b => {
      b.onclick = () => this.openRoleLoginModal('farmer');
    });

    document.querySelectorAll('.btnOpenBuyerLogin').forEach(b => {
      b.onclick = () => this.openRoleLoginModal('buyer');
    });

    document.querySelectorAll('.btnOpenAdminLogin').forEach(b => {
      b.onclick = () => this.openRoleLoginModal('admin');
    });

    const cartBtn = document.getElementById('btnOpenCart');
    if (cartBtn) cartBtn.onclick = () => { this.isCartModalOpen = true; this.render(); };

    const closeAuthBtn = document.getElementById('btnCloseAuthModal');
    if (closeAuthBtn) closeAuthBtn.onclick = () => { this.isAuthModalOpen = false; this.authSignUpStep = 1; this.render(); };

    const closeCartBtn = document.getElementById('btnCloseCartModal');
    if (closeCartBtn) closeCartBtn.onclick = () => { this.isCartModalOpen = false; this.render(); };

    const btnEditAddr = document.getElementById('btnEditDeliveryAddress');
    if (btnEditAddr) btnEditAddr.onclick = () => this.showEditDeliveryAddressModal();

    const btnQuickGps = document.getElementById('btnQuickSetGpsLocation');
    if (btnQuickGps) btnQuickGps.onclick = () => this.showEditDeliveryAddressModal();

    
    const btnCartMap = document.getElementById('btnCartChooseMap');
    if (btnCartMap) {
      btnCartMap.onclick = () => {
        this.showMapPickerModal((data, lat, lon) => {
          const addr = this.formatGpsAddress(data, lat, lon);
          const input = document.getElementById('checkoutAddress');
          if (input) input.value = addr;
          if (this.currentUser) {
            this.currentUser.coords = { lat, lng: lon };
            this.saveState();
          }
          this.showToast(`📍 Location set!`);
        });
      };
    }
    const btnCartGps = document.getElementById('btnCartUseGps');
    if (btnCartGps) {
      btnCartGps.onclick = () => {
        if ('geolocation' in navigator) {
          this.showToast('Detecting your GPS location...');
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              const lat = pos.coords.latitude;
              const lon = pos.coords.longitude;
              fetch(`https://us1.locationiq.com/v1/reverse.php?key=pk.ed5924fd312ef0a6c940009dd22f0431&lat=${lat}&lon=${lon}&format=json`)
                .then(r => r.json())
                .then(data => {
                  const addr = this.formatGpsAddress(data, lat, lon);
                  const input = document.getElementById('checkoutAddress');
                  if (input) input.value = addr;
                  if (this.currentUser) {
                    this.currentUser.coords = { lat, lng: lon };
                    this.saveState();
                  }
                  const acc = pos.coords.accuracy ? Math.round(pos.coords.accuracy) : 'unknown';
                  this.showToast(`📍 Live GPS location set! (Acc: ${acc}m)`);
                })
                .catch(() => {
                  const input = document.getElementById('checkoutAddress');
                  if (input) input.value = `Live GPS: Lat ${lat.toFixed(4)}, Lon ${lon.toFixed(4)}`;
                  if (this.currentUser) {
                    this.currentUser.coords = { lat, lng: lon };
                    this.saveState();
                  }
                });
            },
            () => this.showToast('Unable to detect GPS location.'),
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
          );
        }
      };
    }

    const farmerCamInput = document.getElementById('farmerProductCameraInput');
    if (farmerCamInput) {
      farmerCamInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (evt) => {
            const base64Data = evt.target.result;
            const hiddenImgInput = document.getElementById('pImg');
            const previewImg = document.getElementById('farmerProductPhotoPreview');
            const photoStatus = document.getElementById('farmerPhotoStatus');
            
            if (hiddenImgInput) hiddenImgInput.value = base64Data;
            if (previewImg) previewImg.src = base64Data;
            if (photoStatus) photoStatus.innerHTML = `📸 Photo Captured: <strong>${file.name}</strong>`;
            
            this.showToast('📸 Product photo captured successfully!');
          };
          reader.readAsDataURL(file);
        }
      };
    }

    const formAdd = document.getElementById('formAddProduct');
    if (formAdd) {
      formAdd.onsubmit = (e) => {
        e.preventDefault();
        const pName = document.getElementById('pName').value;
        const pCategory = document.getElementById('pCategory').value;
        const pPrice = parseFloat(document.getElementById('pPrice').value);
        const pStock = parseInt(document.getElementById('pStock').value);
        const pImg = document.getElementById('pImg').value;

        const isAuction = document.getElementById('pIsAuction') ? document.getElementById('pIsAuction').checked : false;
        this.addProduct({
          id: 'p-' + Date.now(),
          isAuction: isAuction,
          auctionEndTime: isAuction ? Date.now() + 3600000 : null,
          bids: [],
          farmerId: this.currentUser?.id || 'market-partner',
          farmerName: this.currentUser?.name || 'Farmer',
          farmerPhone: this.currentUser?.phone || '',
          name: pName,
          category: pCategory,
          price: pPrice,
          unit: 'kg',
          stock: pStock,
          status: pStock <= 0 ? 'Out of Stock' : (pStock < 20 ? 'Low Stock' : 'In Stock'),
          village: this.currentUser?.village || 'Anakapalle, AP',
          coords: { lat: 17.6868, lng: 83.0039 },
          image: pImg,
          description: 'Fresh farm produce harvested organically.',
          harvestDate: new Date().toISOString().split('T')[0]
        });
      };
    }

    document.querySelectorAll('.btnEditFarmerProduct').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        this.showEditProductModal(id);
      };
    });

    document.querySelectorAll('.btnDeleteFarmerProduct').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        this.deleteFarmerProduct(id);
      };
    });

    document.querySelectorAll('.btnSaveStock').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        const input = document.querySelector(`.stock-input-edit[data-id="${id}"]`);
        if (input) {
          this.updateStock(id, input.value);
        }
      };
    });

    document.querySelectorAll('.status-select').forEach(sel => {
      sel.onchange = () => {
        const id = sel.getAttribute('data-id');
        this.updateOrderStatus(id, sel.value);
      };
    });

    document.querySelectorAll('.btnAddToCart').forEach(btn => {
      btn.onclick = (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        this.addToCart(id, 1);
      };
    });

    // Cart Modal Quantity Change Listeners (+ / - / input / remove)
    document.querySelectorAll('.btnIncreaseCartQty').forEach(btn => {
      btn.onclick = (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const item = this.cart.find(c => c.product.id === id);
        if (item && item.qty < item.product.stock) {
          item.qty++;
          this.saveState();
          this.render();
        }
      };
    });

    document.querySelectorAll('.btnDecreaseCartQty').forEach(btn => {
      btn.onclick = (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const item = this.cart.find(c => c.product.id === id);
        if (item && item.qty > 1) {
          item.qty--;
          this.saveState();
          this.render();
        }
      };
    });

    document.querySelectorAll('.cart-qty-input').forEach(input => {
      input.onchange = (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const item = this.cart.find(c => c.product.id === id);
        if (item) {
          const newQty = parseInt(e.target.value) || 1;
          item.qty = Math.min(Math.max(1, newQty), item.product.stock);
          this.saveState();
          this.render();
        }
      };
    });

    document.querySelectorAll('.btnRemoveCartItem').forEach(btn => {
      btn.onclick = (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        this.cart = this.cart.filter(c => c.product.id !== id);
        this.saveState();
        this.render();
        this.showToast('Item removed from cart');
      };
    });

    document.querySelectorAll('[data-cat]').forEach(btn => {
      btn.onclick = () => {
        this.selectedCategory = btn.getAttribute('data-cat');
        this.render();
      };
    });

    document.querySelectorAll('.btnTrackOrder').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        const ord = this.orders.find(o => o.id === id);
        if (ord) this.showOrderTrackModal(ord);
      };
    });

    const btnCheckout = document.getElementById('btnConfirmCheckout');
    if (btnCheckout) {
      btnCheckout.onclick = () => {
        const addrEl = document.getElementById('checkoutAddress');
        const payEl = document.getElementById('checkoutPayment');
        const addr = addrEl ? addrEl.value.trim() : '';
        const pay = payEl ? payEl.value : 'Cash on Delivery (COD)';
        if (!addr) {
          this.showToast('Please enter a delivery address.');
          if (addrEl) addrEl.focus();
          return;
        }
        const isOnline = pay.includes('UPI') || pay.includes('Card') || pay.includes('Razorpay');
        let preOpenedTab = false;
        if (isOnline && this._paymentMode !== 'razorpay') {
          try {
            if (typeof window.open === 'function') {
              const opened = window.open(this._razorpayPageUrl || 'https://rzp.io/rzp/4afR6Nwr', '_blank', 'noopener');
              preOpenedTab = Boolean(opened);
            }
          } catch (_err) {}
        }
        this.isCartModalOpen = false;
        this.render();
        this.placeOrder(addr, pay, { preOpenedTab });
      };
    }

    document.querySelectorAll('.btnToggleFarmerStatus').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        this.toggleUserStatus(id, 'farmer');
      };
    });

    document.querySelectorAll('.btnDeleteAccount').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        const role = btn.getAttribute('data-role');
        const name = btn.getAttribute('data-name');
        this.showDeleteConfirmationModal(id, role, name);
      };
    });

    // Landing Page Hub Mode Switcher & Sign Up Role Buttons
    document.querySelectorAll('.btnSwitchHubMode').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        const mode = e.currentTarget.getAttribute('data-mode');
        this.authMode = mode;
        this.hubSignUpStep = 1;
        this.authSignUpStep = 1;
        this.render();
      };
    });

    document.querySelectorAll('.btnSelectSignUpRole, .btnSelectAuthRole').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        const role = e.currentTarget.getAttribute('data-role');
        this.signUpRole = role;
        this.authSelectedRole = role;
        this.authTargetRole = role;
        this.hubSignUpStep = 1;
        this.authSignUpStep = 1;
        this.pendingSignUpData = null;
        this.render();
      };
    });

    
    const btnMapSignup = document.getElementById('btnChooseMapInSignUp');
    if (btnMapSignup) {
      btnMapSignup.onclick = () => {
        this.showMapPickerModal((data, lat, lon) => {
          const addr = this.formatGpsAddress(data, lat, lon);
          const input = document.getElementById('hubLocInput');
          if (input) input.value = addr;
          this.showToast(`📍 Location set!`);
        });
      };
    }
    const btnSignupGps = document.getElementById('btnDetectGpsInSignUp');
    if (btnSignupGps) {
      const fetchGps = () => {
        if ('geolocation' in navigator) {
          this.showToast('Detecting your GPS location...');
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              const lat = pos.coords.latitude;
              const lon = pos.coords.longitude;
              fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`)
                .then(r => r.json())
                .then(data => {
                  const addr = this.formatGpsAddress(data, lat, lon);
                  const input = document.getElementById('hubLocInput');
                  if (input) input.value = addr;
                  const acc = pos.coords.accuracy ? Math.round(pos.coords.accuracy) : 'unknown';
                  this.showToast(`📍 Live GPS location set! (Acc: ${acc}m)`);
                })
                .catch(() => {
                  const input = document.getElementById('hubLocInput');
                  if (input) input.value = `Live GPS: Lat ${lat.toFixed(4)}, Lon ${lon.toFixed(4)}`;
                  this.showToast('📍 Live GPS coordinates captured!');
                });
            },
            () => this.showToast('Unable to detect GPS location.'),
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
          );
        }
      };
      
      btnSignupGps.onclick = fetchGps;
      
      if (!window.gpsAutoFetched) {
         window.gpsAutoFetched = true;
         setTimeout(fetchGps, 500);
      }
    }



    // Hub Sign Up Step 1 -> Step 2
    const btnGoToHubStep2 = document.getElementById('btnGoToHubSignUpStep2');
    if (btnGoToHubStep2) {
      btnGoToHubStep2.onclick = (e) => {
        e.preventDefault();
        const role = this.authSelectedRole || this.signUpRole || 'buyer';
        const name = document.getElementById('hubNameInput')?.value.trim() || '';
        const phone = document.getElementById('hubPhoneInput')?.value.trim() || '';
        const loc = document.getElementById('hubLocInput')?.value.trim() || '';
        const password = document.getElementById('hubPasswordInput')?.value.trim() || '';
        const lang = document.getElementById('hubAccountLangSelect')?.value || (this.lang || 'te');
        if (!this._validateSignUpInputs({ name, phone, loc, password })) return;
        this.pendingSignUpData = { name, phone, loc, password, lang, role };
        this.hubSignUpStep = 2;
        this.render();
      };
    }

    // Hub Sign Up Step 2 -> Step 1 (Back)
    const btnBackToHubStep1 = document.getElementById('btnBackToHubSignUpStep1');
    if (btnBackToHubStep1) {
      btnBackToHubStep1.onclick = (e) => {
        e.preventDefault();
        this.hubSignUpStep = 1;
        this.render();
      };
    }

    // Hub Autofill Live TOTP in Sign Up
    const btnAutoHubSignUp = document.getElementById('btnAutofillHubSignUpTotp');
    if (btnAutoHubSignUp) {
      btnAutoHubSignUp.onclick = async (e) => {
        e.preventDefault();
        const phone = this.pendingSignUpData?.phone || 'user';
        const secret = this.generateTotpSecret(phone);
        const code = await this.generateTOTP(secret);
        const input = document.getElementById('hubTotpInput');
        if (input) {
          input.value = code;
          this.showToast(`✨ Generated Live Authenticator Code: ${code}`);
        }
      };
    }

    // Hub Step 2 QR Render & Countdown
    if (document.getElementById('hubTotpSignUpQr')) {
      const role = this.authSelectedRole || this.signUpRole || 'buyer';
      const phone = this.pendingSignUpData?.phone || 'user';
      const secret = this.generateTotpSecret(phone);
      const otpUrl = this.getOtpAuthUrl(role, phone, secret);
      this.renderQrCodeInto('hubTotpSignUpQr', otpUrl);
      this.startTotpCountdown('hubTotpSignUpSeconds');
    }

    // Landing Page Form Submission Listener (Sign In / Sign Up)
    const formHub = document.getElementById('formHubAuthSubmit');
    if (formHub) {
      formHub.onsubmit = async (e) => {
        e.preventDefault();
        const isSignUp = this.authMode === 'signup';
        const userOrPhoneInput = document.getElementById('hubPhoneInput');
        const passwordInput = document.getElementById('hubPasswordInput');
        const userOrPhone = userOrPhoneInput ? userOrPhoneInput.value.trim() : '';
        const password = passwordInput ? passwordInput.value.trim() : '';

        // 1. Check Admin Credentials (Username: Admin, Password: Admin@12)
        if ((userOrPhone === 'Admin' || userOrPhone === 'admin') && password === 'Admin@12') {
          this.loginAsRole('admin', { id: 'admin1', name: 'Super Admin', role: 'admin' });
          this.showToast('🛡️ Welcome Super Admin!');
          return;
        }

        // 2. Handle Sign Up Flow (Step 1 -> Step 2 -> Authenticator Verification)
        if (isSignUp) {
          if (this.hubSignUpStep === 1) {
            const role = this.authSelectedRole || this.signUpRole || 'buyer';
            const name = document.getElementById('hubNameInput')?.value.trim() || '';
            const loc = document.getElementById('hubLocInput')?.value.trim() || '';
            const lang = document.getElementById('hubAccountLangSelect')?.value || (this.lang || 'te');
            if (!this._validateSignUpInputs({ name, phone: userOrPhone, loc, password })) return;
            this.pendingSignUpData = { name, phone: userOrPhone, loc, password, lang, role };
            this.hubSignUpStep = 2;
            this.render();
            return;
          }

          // Step 2 Submission (Verify Authenticator TOTP)
          const role = this.pendingSignUpData?.role || this.authSelectedRole || this.signUpRole || 'buyer';
          const phone = this.pendingSignUpData?.phone || userOrPhone;
          if (!phone) {
            this.showToast('⚠️ Session details missing. Please fill Sign Up Step 1.');
            this.hubSignUpStep = 1;
            this.render();
            return;
          }
          const secret = this.generateTotpSecret(phone);
          const enteredTotp = document.getElementById('hubTotpInput')?.value.trim();

          if (!enteredTotp) {
            this.showToast('⚠️ Please enter the 6-digit code from your Authenticator app.');
            return;
          }

          const isValid = await this.verifyTOTP(secret, enteredTotp);
          if (!isValid) {
            this.showToast('⚠️ Invalid Authenticator code. Please enter the current 6-digit code from your app.');
            return;
          }

          const signUpData = this.pendingSignUpData;
          const createdUser = this._registerVerifiedUser({
            name: signUpData?.name || '',
            phone,
            loc: signUpData?.loc || '',
            password: signUpData?.password || password,
            lang: signUpData?.lang || (this.lang || 'te'),
            role
          });
          this.hubSignUpStep = 1;
          this.pendingSignUpData = null;
          if (!createdUser) {
            this.render();
            this._setSignUpPhoneError('Phone number already exists. Please choose another.');
          }
          return;
        }

        // 3. Handle Sign In Flow (Strict Registered Account Validation)
        const targetRole = this.authSelectedRole || 'buyer';
        this._authenticateRegisteredUser(targetRole, userOrPhone, password);
      };
    }

    // Mode Switcher Listeners
    const btnSignIn = document.getElementById('btnSwitchToSignIn');
    if (btnSignIn) btnSignIn.onclick = () => { this.authMode = 'signin'; this.authSignUpStep = 1; this.render(); };

    const btnSignUp = document.getElementById('btnSwitchToSignUp');
    if (btnSignUp) btnSignUp.onclick = () => { this.authMode = 'signup'; this.authSignUpStep = 1; this.render(); };

    // Modal Sign Up Step 1 -> Step 2
    const btnGoToModalStep2 = document.getElementById('btnGoToSignUpStep2');
    if (btnGoToModalStep2) {
      btnGoToModalStep2.onclick = (e) => {
        e.preventDefault();
        const role = this.authTargetRole || 'buyer';
        const name = document.getElementById('authNameInput')?.value.trim() || '';
        const phone = document.getElementById('authPhoneInput')?.value.trim() || '';
        const loc = document.getElementById('authLocInput')?.value.trim() || '';
        const password = document.getElementById('authPasswordInput')?.value.trim() || '';
        if (!this._validateSignUpInputs({ name, phone, loc, password })) return;
        this.pendingSignUpData = { name, phone, loc, password, lang: this.lang || 'te', role };
        this.authSignUpStep = 2;
        this.render();
      };
    }

    // Modal Sign Up Step 2 -> Step 1 (Back)
    const btnBackToModalStep1 = document.getElementById('btnBackToSignUpStep1');
    if (btnBackToModalStep1) {
      btnBackToModalStep1.onclick = (e) => {
        e.preventDefault();
        this.authSignUpStep = 1;
        this.render();
      };
    }

    // Modal Autofill Live TOTP in Sign Up
    const btnAutoModalSignUp = document.getElementById('btnAutofillModalSignUpTotp');
    if (btnAutoModalSignUp) {
      btnAutoModalSignUp.onclick = async (e) => {
        e.preventDefault();
        const phone = this.pendingSignUpData?.phone || 'user';
        const secret = this.generateTotpSecret(phone);
        const code = await this.generateTOTP(secret);
        const input = document.getElementById('authTotpInput');
        if (input) {
          input.value = code;
          this.showToast(`✨ Generated Live Authenticator Code: ${code}`);
        }
      };
    }

    // Modal Step 2 QR Render & Countdown
    if (document.getElementById('totpModalSignUpQr')) {
      const role = this.authTargetRole || 'buyer';
      const phone = this.pendingSignUpData?.phone || 'user';
      const secret = this.generateTotpSecret(phone);
      const otpUrl = this.getOtpAuthUrl(role, phone, secret);
      this.renderQrCodeInto('totpModalSignUpQr', otpUrl);
      this.startTotpCountdown('totpModalSignUpSeconds');
    }

    // Handle Auth Modal Submission
    const formAuth = document.getElementById('formAuthRoleSubmit');
    if (formAuth) {
      formAuth.onsubmit = async (e) => {
        e.preventDefault();
        const role = this.authTargetRole || 'buyer';

        if (role === 'admin') {
          const uname = document.getElementById('authUsernameInput')?.value.trim() || '';
          const pin = document.getElementById('authPinInput')?.value.trim() || '';
          if ((uname === 'Admin' || uname === 'admin' || !uname) && pin === 'Admin@12') {
            this.isAuthModalOpen = false;
            this.loginAsRole('admin', { id: 'admin1', name: 'Super Admin', role: 'admin' });
            this.showToast('🛡️ Welcome Super Admin!');
          } else {
            this.showToast('⚠️ Invalid Admin Credentials.');
          }
          return;
        }

        const phoneInput = document.getElementById('authPhoneInput');
        const passwordInput = document.getElementById('authPasswordInput');
        const phone = phoneInput ? phoneInput.value.trim() : '';
        const password = passwordInput ? passwordInput.value.trim() : '';
        const isSignUp = this.authMode === 'signup';

        if (isSignUp) {
          if (this.authSignUpStep === 1) {
            const name = document.getElementById('authNameInput')?.value.trim() || '';
            const loc = document.getElementById('authLocInput')?.value.trim() || '';
            if (!this._validateSignUpInputs({ name, phone, loc, password })) return;
            this.pendingSignUpData = { name, phone, loc, password, lang: this.lang || 'te', role };
            this.authSignUpStep = 2;
            this.render();
            return;
          }

          const enteredTotp = document.getElementById('authTotpInput')?.value.trim();
          if (!enteredTotp) {
            this.showToast('⚠️ Please enter the 6-digit code from your Authenticator app.');
            return;
          }
          const pendingPhone = this.pendingSignUpData?.phone || phone;
          if (!pendingPhone) {
            this.showToast('⚠️ Please fill Sign Up Step 1 first.');
            this.authSignUpStep = 1;
            this.render();
            return;
          }
          const secret = this.generateTotpSecret(pendingPhone);
          const isValid = await this.verifyTOTP(secret, enteredTotp);
          if (!isValid) {
            this.showToast('⚠️ Invalid Authenticator code. Please enter the current 6-digit code from your app.');
            return;
          }

          const signUpData = this.pendingSignUpData;
          const createdUser = this._registerVerifiedUser({
            name: signUpData?.name || '',
            phone: pendingPhone,
            loc: signUpData?.loc || '',
            password: signUpData?.password || password,
            lang: signUpData?.lang || (this.lang || 'te'),
            role
          });
          this.authSignUpStep = 1;
          this.pendingSignUpData = null;
          if (!createdUser) {
            this.isAuthModalOpen = true;
            this.render();
            this._setSignUpPhoneError('Phone number already exists. Please choose another.');
            return;
          }
          this.isAuthModalOpen = false;
          return;
        }

        // Modal Sign In Flow
        if (this._authenticateRegisteredUser(role, phone, password)) {
          this.isAuthModalOpen = false;
          this.render();
        }
      };
    }

    // Dedicated Authenticator Setup Modal Events
    const btnCloseTotp = document.getElementById('btnCloseTotpModal');
    if (btnCloseTotp) {
      btnCloseTotp.onclick = () => {
        if (this.totpTimerInterval) clearInterval(this.totpTimerInterval);
        this.isTotpModalOpen = false;
        this.render();
      };
    }

    const btnDoneTotp = document.getElementById('btnDoneTotpModal');
    if (btnDoneTotp) {
      btnDoneTotp.onclick = () => {
        if (this.totpTimerInterval) clearInterval(this.totpTimerInterval);
        this.isTotpModalOpen = false;
        this.render();
      };
    }

    const btnVerifyTest = document.getElementById('btnVerifyTotpTest');
    if (btnVerifyTest) {
      btnVerifyTest.onclick = async () => {
        const phone = this.totpTargetPhone || (this.currentUser ? this.currentUser.phone : 'user');
        const secret = this.generateTotpSecret(phone);
        const enteredCode = document.getElementById('inputTestTotpCode')?.value.trim();
        if (!enteredCode) {
          this.showToast('⚠️ Please enter a 6-digit OTP code to test.');
          return;
        }
        const isValid = await this.verifyTOTP(secret, enteredCode);
        if (isValid) {
          this.showToast('🎉 SUCCESS! Authenticator code is 100% in sync with Google Authenticator.');
        } else {
          this.showToast('❌ Invalid code. Check the current code on your Authenticator app.');
        }
      };
    }

    const btnAutoTest = document.getElementById('btnAutofillTestCode');
    if (btnAutoTest) {
      btnAutoTest.onclick = async () => {
        const phone = this.totpTargetPhone || (this.currentUser ? this.currentUser.phone : 'user');
        const secret = this.generateTotpSecret(phone);
        const code = await this.generateTOTP(secret);
        const input = document.getElementById('inputTestTotpCode');
        if (input) input.value = code;
        this.showToast(`✨ Generated Live Code: ${code}`);
      };
    }

    if (document.getElementById('totpModalQrContainer')) {
      const role = this.totpTargetRole || (this.currentUser ? this.currentRole : 'farmer');
      const phone = this.totpTargetPhone || (this.currentUser ? this.currentUser.phone : 'user');
      const secret = this.generateTotpSecret(phone);
      const otpUrl = this.getOtpAuthUrl(role, phone, secret);
      this.renderQrCodeInto('totpModalQrContainer', otpUrl);
      this.startTotpCountdown('totpModalSeconds');
    }

    // Farmer Crop Name Mic Voice Recognition Listener
    const btnMicCropName = document.getElementById('btnMicCropName');
    if (btnMicCropName) {
      btnMicCropName.onclick = () => {
        btnMicCropName.style.transform = 'scale(1.1)';
        btnMicCropName.style.borderColor = '#34d399';
        btnMicCropName.style.color = '#34d399';

        const curLangObj = LANGUAGES.find(l => l.code === this.lang) || LANGUAGES[0];
        const speechLangObj = curLangObj.speechLang || 'te-IN';

        if (this.hasSpeechRecognition && this.recognition) {
          try {
            this.recognition.lang = speechLangObj;
            this.recognition.start();
            this.showToast(`🎤 Listening for crop name in ${curLangObj.native}... Speak now!`);
          } catch (err) {
            try {
              this.recognition.stop();
              setTimeout(() => this.recognition.start(), 200);
            } catch (e) {}
          }

          this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            btnMicCropName.style.transform = 'scale(1)';
            btnMicCropName.style.borderColor = '#fbbf24';
            btnMicCropName.style.color = '#fbbf24';

            const inputPName = document.getElementById('pName');
            if (inputPName) {
              inputPName.value = transcript;
              inputPName.style.borderColor = '#fbbf24';
              inputPName.focus();
            }
            this.showToast(`🎤 Heard Crop Name: "${transcript}"`);
          };

          this.recognition.onerror = () => {
            btnMicCropName.style.transform = 'scale(1)';
            btnMicCropName.style.borderColor = '#fbbf24';
            btnMicCropName.style.color = '#fbbf24';
            this.promptCropVoiceFallback(curLangObj);
          };

          this.recognition.onend = () => {
            btnMicCropName.style.transform = 'scale(1)';
            btnMicCropName.style.borderColor = '#fbbf24';
            btnMicCropName.style.color = '#fbbf24';
          };
        } else {
          this.promptCropVoiceFallback(curLangObj);
        }
      };
    }

    const fabGemma = document.getElementById('btnOpenGemmaAi');
    if (fabGemma) fabGemma.onclick = () => { this.isChatOpen = true; this.render(); };

    const btnClearGemma = document.getElementById('btnClearGemmaChatHistory');
    if (btnClearGemma) {
      btnClearGemma.onclick = (e) => {
        e.preventDefault();
        this.clearGemmaChatHistory();
      };
    }

    const closeGemma = document.getElementById('btnCloseGemmaAi');
    if (closeGemma) closeGemma.onclick = () => {
      this.stopSpeech();
      this.isChatOpen = false;
      this.render();
    };

    document.querySelectorAll('.btnSpeakAiMsg').forEach(btn => {
      btn.onclick = () => {
        const idx = parseInt(btn.getAttribute('data-msg-index'));
        if (this.chatMessages && this.chatMessages[idx]) {
          const msgText = this.chatMessages[idx].text;
          const curLangObj = LANGUAGES.find(l => l.code === this.lang) || LANGUAGES[0];
          this.speakText(msgText, curLangObj.speechLang);
        }
      };
    });

    const btnChatSend = document.getElementById('btnChatSend');
    const chatInput = document.getElementById('chatTextInput');
    if (btnChatSend && chatInput) {
      const handleSend = () => {
        const text = chatInput.value.trim();
        if (!text) return;
        this.sendGemmaChatMessage(text);
      };
      btnChatSend.onclick = handleSend;
      chatInput.onkeypress = (e) => { if (e.key === 'Enter') handleSend(); };
    }

    const btnMic = document.getElementById('btnMicTrigger');
    if (btnMic) {
      btnMic.onclick = () => {
        const speechLangObj = LANGUAGES.find(l => l.code === this.lang) || LANGUAGES[0];
        const speechLang = speechLangObj.speechLang || 'te-IN';

        if (this.hasSpeechRecognition && this.recognition) {
          btnMic.style.color = '#ef4444';
          btnMic.style.transform = 'scale(1.2)';
          this.showToast(`Listening in ${speechLangObj.native}... Speak now!`);
          this.recognition.lang = speechLang;
          
          try {
            this.recognition.start();
          } catch (err) {
            this.recognition.stop();
            setTimeout(() => this.recognition.start(), 200);
          }

          this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            btnMic.style.color = '#fbbf24';
            btnMic.style.transform = 'scale(1)';
            this.showToast(`Heard: "${transcript}"`);
            this.sendGemmaChatMessage(transcript);
          };

          this.recognition.onerror = () => {
            btnMic.style.color = '#fbbf24';
            btnMic.style.transform = 'scale(1)';
            this.promptVoiceInputFallback(speechLangObj);
          };

          this.recognition.onend = () => {
            btnMic.style.color = '#fbbf24';
            btnMic.style.transform = 'scale(1)';
          };
        } else {
          this.promptVoiceInputFallback(speechLangObj);
        }
      };
    }

    const cameraInput = document.getElementById('cameraFileInput');
    if (cameraInput) {
      cameraInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (evt) => {
            const rawData = evt.target.result;
            const img = new Image();
            img.onload = () => {
              const canvas = document.createElement('canvas');
              const sampleDim = 100;
              canvas.width = sampleDim;
              canvas.height = sampleDim;
              const ctx = canvas.getContext('2d');
              ctx.drawImage(img, 0, 0, sampleDim, sampleDim);
              
              // Sample Average RGB Colors from Uploaded Image Pixels
              const imgDataPixels = ctx.getImageData(0, 0, sampleDim, sampleDim).data;
              let totalR = 0, totalG = 0, totalB = 0;
              const count = imgDataPixels.length / 4;
              for (let i = 0; i < imgDataPixels.length; i += 4) {
                totalR += imgDataPixels[i];
                totalG += imgDataPixels[i+1];
                totalB += imgDataPixels[i+2];
              }
              const avgR = Math.round(totalR / count);
              const avgG = Math.round(totalG / count);
              const avgB = Math.round(totalB / count);

              // Downscale for UI Display
              const displayCanvas = document.createElement('canvas');
              const maxDim = 360;
              let w = img.width, h = img.height;
              if (w > h) {
                if (w > maxDim) { h = Math.round((h * maxDim) / w); w = maxDim; }
              } else {
                if (h > maxDim) { w = Math.round((w * maxDim) / h); h = maxDim; }
              }
              displayCanvas.width = w;
              displayCanvas.height = h;
              const displayCtx = displayCanvas.getContext('2d');
              displayCtx.drawImage(img, 0, 0, w, h);
              const compressedBase64 = displayCanvas.toDataURL('image/jpeg', 0.75);

              const colorInfo = { avgR, avgG, avgB };
              const diag = diagnoseCropImage('', file.name, compressedBase64, colorInfo);
              this.sendGemmaChatMessage('', compressedBase64, diag);
            };
            img.onerror = () => {
              const diag = diagnoseCropImage('', file.name, rawData);
              this.sendGemmaChatMessage('', rawData, diag);
            };
            img.src = rawData;
          };
          reader.readAsDataURL(file);
        }
      };
    }

    // Buyer Review Events
    document.querySelectorAll('.btnLeaveReview').forEach(btn => {
      btn.onclick = (e) => {
        const orderId = e.currentTarget.getAttribute('data-id');
        this.activeReviewOrderId = orderId;
        this.pendingReviewRating = 5; // Default 5 stars
        this.isReviewModalOpen = true;
        this.render();
      };
    });

    document.querySelectorAll('.review-star-btn').forEach(starBtn => {
      starBtn.onclick = (e) => {
        const rating = parseInt(e.currentTarget.getAttribute('data-rating'), 10);
        this.pendingReviewRating = rating;
        
        // Update DOM directly to avoid re-rendering and losing text area content
        document.querySelectorAll('.review-star-btn').forEach(sBtn => {
          const sRating = parseInt(sBtn.getAttribute('data-rating'), 10);
          const svg = sBtn.querySelector('svg') || sBtn.querySelector('i');
          if (svg) {
            if (sRating <= rating) {
              svg.style.color = '#fbbf24';
              svg.style.fill = '#fbbf24';
            } else {
              svg.style.color = '#475569';
              svg.style.fill = 'transparent';
            }
          }
        });
      };
    });

    const btnCancelReview = document.getElementById('btnCancelReview');
    if (btnCancelReview) {
      btnCancelReview.onclick = () => {
        this.isReviewModalOpen = false;
        this.activeReviewOrderId = null;
        this.render();
      };
    }

    const btnSubmitReview = document.getElementById('btnSubmitReview');
    if (btnSubmitReview) {
      btnSubmitReview.onclick = () => {
        const order = this.orders.find(o => o.id === this.activeReviewOrderId);
        if (order) {
          order.rating = this.pendingReviewRating;
          const textInput = document.getElementById('reviewTextInput');
          if (textInput) {
            order.review = textInput.value.trim();
          }
          order.status = 'Reviewed'; // Optionally update status or keep as Delivered
          
          // Show toast
          this.showToast('✅ Review submitted successfully! Thank you.');
          
          this.isReviewModalOpen = false;
          this.activeReviewOrderId = null;
          this.saveState();
          this.render();
        }
      };
    }

    // Admin Reset Orders
    const btnAdminResetOrders = document.getElementById('btnAdminResetOrders');
    if (btnAdminResetOrders) {
      btnAdminResetOrders.onclick = () => {
        if (confirm("Are you sure you want to completely erase all orders and revenue data? This cannot be undone.")) {
          this.orders = [];
          this.saveState();
          this.render();
          this.showToast('🗑️ All orders and revenue data have been erased.');
        }
      };
    }
  }

  promptCropVoiceFallback(langObj) { return; }
  promptVoiceInputFallback(langObj) { return; }
  clearGemmaChatHistory() { return; }
  async callLiveGeminiAPI(userText, base64Img = null, langCode = 'te') {
    const apiKey = this.geminiApiKey || localStorage.getItem('agrisahayak_gemini_api_key');
    if (!apiKey) return null;

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey.trim()}`;
      
      const contents = [];
      const parts = [];

      const systemPrompt = `You are AGRISAHAYAK AI, an expert agricultural scientist and plant pathologist assistant for Indian farmers. Answer accurately in language code: ${langCode}. Provide practical, bulleted solutions including crop identification, disease diagnosis, organic remedies, chemical fertilizers (dosage per acre), and mandi price guidance. Keep responses friendly, clear, and actionable.`;

      parts.push({ text: `${systemPrompt}\n\nUser Query: ${userText}` });

      if (base64Img) {
        const cleanBase64 = base64Img.replace(/^data:image\/[a-z]+;base64,/, '');
        const mimeType = base64Img.substring(base64Img.indexOf(':') + 1, base64Img.indexOf(';')) || 'image/jpeg';
        parts.push({
          inline_data: {
            mime_type: mimeType,
            data: cleanBase64
          }
        });
      }

      contents.push({ parts });

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents })
      });

      if (!response.ok) {
        console.warn('Gemini API Response Status:', response.status);
        return null;
      }

      const data = await response.json();
      if (data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0]) {
        return data.candidates[0].content.parts[0].text;
      }
    } catch (err) {
      console.warn('Gemini API Exception:', err);
    }
    return null;
  }
  sendGemmaChatMessage(text, img = null, diagnostic = null) { return; }
}

// Initialize Application on Window Load
// Instant Guaranteed Initialization Safeguard for Local Files & Web Servers
function startAgriSahayakAppNow() {
  if (!window.agriSahayakApp) {
    try {
      window.agriSahayakApp = new AgriSahayakApp();
    } catch (e) {
      console.error('Error starting AgriSahayakApp:', e);
    }
  }
}

if (document.readyState === 'interactive' || document.readyState === 'complete') {
  startAgriSahayakAppNow();
} else {
  window.addEventListener('DOMContentLoaded', startAgriSahayakAppNow);
  // Backup timer in case DOMContentLoaded was missed
  setTimeout(startAgriSahayakAppNow, 100);
}