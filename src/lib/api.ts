export async function studentSignup(data: any) {
  const res = await fetch('/api/auth/student-signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function registerFace(data: { trustId: string, descriptor: number[] }) {
  const res = await fetch('/api/auth/register-face', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function getStudent(trustId: string) {
  const res = await fetch(`/api/auth/student/${trustId}`);
  return res.json();
}

export async function adminLogin(email: string) {
  const res = await fetch('/api/auth/admin-login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  });
  return res.json();
}

export async function adminVerifyOtp(email: string, otp: string) {
  const res = await fetch('/api/auth/admin-verify-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, otp })
  });
  return res.json();
}

export async function markAttendance(data: { trustId: string, lat: number, lng: number, descriptor: number[] }) {
  const res = await fetch('/api/attendance', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function submitApplication(data: any) {
  const res = await fetch('/api/applications', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function trackApplication(trustId: string) {
  const res = await fetch(`/api/applications/tracker/${trustId}`);
  if (!res.ok) throw new Error('Not found');
  return res.json();
}
