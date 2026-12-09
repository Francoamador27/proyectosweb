"use client";
import { forwardRef, useImperativeHandle, useRef } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';

/**
 * Captcha de Cloudflare Turnstile.
 * Expone `reset()` por ref: el token de Turnstile es de un solo uso, así que
 * después de cada envío (bien o mal) hay que pedir uno nuevo. Al resetear,
 * el widget se vuelve a resolver solo y llama otra vez a `onVerify`.
 */
const TurnstileCaptcha = forwardRef(({ onVerify }, ref) => {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const widgetRef = useRef(null);

  useImperativeHandle(ref, () => ({
    reset: () => {
      onVerify('');
      widgetRef.current?.reset();
    },
  }), [onVerify]);

  return (
    <Turnstile
      ref={widgetRef}
      siteKey={siteKey}
      onSuccess={(token) => onVerify(token)} // devuelve el token al componente padre
      // Si el token vence o falla la verificación, se limpia y se pide otro
      onExpire={() => {
        onVerify('');
        widgetRef.current?.reset();
      }}
      onError={() => onVerify('')}
    />
  );
});

TurnstileCaptcha.displayName = 'TurnstileCaptcha';

export default TurnstileCaptcha;
