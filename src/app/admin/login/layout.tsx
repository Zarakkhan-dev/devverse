import { redirect } from 'next/navigation';

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  redirect('/login');
}