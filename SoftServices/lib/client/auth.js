import { signOut } from 'next-auth/react';

export async function signOutToHome() {
  await signOut({ callbackUrl: '/', redirect: false });
  window.location.replace('/');
}
