'use client';

import { useState } from 'react';

const primaryLink: React.CSSProperties = {
  padding: '10px 16px',
  backgroundColor: '#00D4FF',
  color: '#09090b',
  borderRadius: 4,
  fontSize: 12,
  fontWeight: 600,
  textDecoration: 'none',
};

const secondaryLink: React.CSSProperties = {
  padding: '10px 16px',
  border: '1px solid #27272a',
  color: '#e4e4e7',
  borderRadius: 4,
  fontSize: 12,
  fontWeight: 600,
  textDecoration: 'none',
};

const secondaryButton: React.CSSProperties = {
  padding: '10px 16px',
  backgroundColor: 'transparent',
  color: '#e4e4e7',
  border: '1px solid #27272a',
  borderRadius: 4,
  fontFamily: 'inherit',
  fontSize: 12,
  fontWeight: 600,
  cursor: 'pointer',
};

export default function InstallPage() {
  const [shop, setShop] = useState('');

  const handleInstall = (e: React.FormEvent) => {
    e.preventDefault();
    let shopDomain = shop.trim()
      .replace(/^https?:\/\//, '')
      .replace(/\/+$/, '');
    if (!shopDomain.includes('.')) {
      shopDomain = `${shopDomain}.myshopify.com`;
    }
    window.location.href = `/api/auth?shop=${encodeURIComponent(shopDomain)}`;
  };

  return (
    <div style={{ maxWidth: 480, margin: '80px auto', padding: '0 24px' }}>
      <div style={{
        border: '1px solid #27272a',
        borderRadius: 8,
        padding: 32,
        backgroundColor: '#0a0a0c',
      }}>
        <h1 style={{ fontSize: 20, marginTop: 0, marginBottom: 8 }}>
          <span style={{ color: '#00D4FF' }}>Cipher</span>Pay for Shopify
        </h1>
        <p style={{ color: '#71717a', fontSize: 13, marginBottom: 24, lineHeight: 1.6 }}>
          Accept shielded Zcash payments on your Shopify store.
          Non-custodial, private, instant detection.
        </p>

        <h2 style={{ fontSize: 13, marginTop: 0, marginBottom: 8, color: '#e4e4e7' }}>New store? Set up from your CipherPay dashboard</h2>
        <p style={{ color: '#a1a1aa', fontSize: 12, marginTop: 0, marginBottom: 16, lineHeight: 1.7 }}>
          CipherPay is not on the Shopify App Store. Each store creates its own private Shopify app,
          then connects it in the CipherPay dashboard, which deploys the checkout button to that app.
          Setup takes about 15 minutes and needs no code.
        </p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <a href="https://www.cipherpay.app/en/docs/shopify" style={primaryLink}>
            READ THE SETUP GUIDE
          </a>
          <a href="https://www.cipherpay.app/en/dashboard" style={secondaryLink}>
            OPEN DASHBOARD
          </a>
        </div>

        <details style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid #27272a' }}>
          <summary style={{ fontSize: 11, color: '#71717a', cursor: 'pointer', textTransform: 'uppercase', letterSpacing: 1 }}>
            Already use the original shared CipherPay app?
          </summary>
          <p style={{ fontSize: 11, color: '#52525b', marginTop: 12, marginBottom: 12, lineHeight: 1.8 }}>
            Enter your store to reinstall it. New stores should use the setup guide above instead.
          </p>
          <form onSubmit={handleInstall}>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                aria-label="Your Shopify store"
                placeholder="your-store.myshopify.com"
                value={shop}
                onChange={(e) => setShop(e.target.value)}
                required
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  backgroundColor: '#18181b',
                  border: '1px solid #27272a',
                  borderRadius: 4,
                  color: '#e4e4e7',
                  fontFamily: 'inherit',
                  fontSize: 13,
                  outline: 'none',
                }}
              />
              <button type="submit" style={secondaryButton}>
                REINSTALL
              </button>
            </div>
          </form>
        </details>
      </div>

      <p style={{ textAlign: 'center', marginTop: 24, fontSize: 11, color: '#52525b' }}>
        <a href="https://cipherpay.app" target="_blank" rel="noopener noreferrer" style={{ color: '#00D4FF', textDecoration: 'none' }}>
          cipherpay.app
        </a>
        {' · '}
        <a href="https://www.cipherpay.app/en/docs/shopify" target="_blank" rel="noopener noreferrer" style={{ color: '#71717a', textDecoration: 'none' }}>
          Documentation
        </a>
      </p>
    </div>
  );
}
