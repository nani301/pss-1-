import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';

// Mock In-Memory Database
const DB = {
  students: new Map<string, any>(),       // trustId -> { trustId, name, mobileNumber, descriptor }
  attendance: [] as any[],                // array of attendance logs
  applications: new Map<string, any>()    // appId -> application details
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Supabase/Auth/Student Mock Endpoints
  app.post('/api/auth/student-signup', (req, res) => {
    const { inviteCode, name, mobileNumber, sscDetails, course, branch } = req.body;
    
    // Mock invite code validation
    if (inviteCode !== '123456') {
      return res.status(400).json({ error: 'Invalid invite code' });
    }

    const trustId = `2024-${course}-${Math.floor(100 + Math.random() * 900)}`;
    
    DB.students.set(trustId, { name, mobileNumber, trustId });

    res.json({
      success: true,
      student: { name, mobileNumber, trustId },
      message: `Created auth user with PSS@${mobileNumber}. Emailed Student ID: ${trustId}`
    });
  });

  app.post('/api/auth/register-face', (req, res) => {
    const { trustId, descriptor } = req.body;
    const student = DB.students.get(trustId);
    if (!student) {
      return res.status(404).json({ success: false, error: 'Student not found. Please sign up first.' });
    }
    
    student.descriptor = descriptor;
    DB.students.set(trustId, student);
    
    res.json({ success: true, message: 'Face descriptor registered successfully.' });
  });

  app.get('/api/auth/student/:trustId', (req, res) => {
    const student = DB.students.get(req.params.trustId);
    if (student) {
      res.json({ success: true, student });
    } else {
      res.status(404).json({ success: false, error: 'Student not found' });
    }
  });

  app.post('/api/auth/admin-login', (req, res) => {
    const { email } = req.body;
    res.json({ success: true, message: 'OTP sent to ' + email });
  });

  app.post('/api/auth/admin-verify-otp', (req, res) => {
    const { email, otp } = req.body;
    if (otp === '123456') {
      let role = 'branch_incharge';
      if (email === 'chairman@psstrust.org') role = 'chairman';
      if (email === 'super@psstrust.org') role = 'super_incharge';

      res.json({ success: true, role, token: 'mock-token-' + role });
    } else {
      res.status(400).json({ error: 'Invalid OTP' });
    }
  });

  app.post('/api/attendance', (req, res) => {
    const { trustId, lat, lng } = req.body;
    const student = DB.students.get(trustId);
    if (!student) {
      return res.status(404).json({ success: false, error: 'Student not found' });
    }
    
    DB.attendance.push({ trustId, lat, lng, date: new Date().toISOString() });
    res.json({ success: true, message: 'Attendance marked successfully' });
  });

  app.post('/api/applications', (req, res) => {
    const { trustId, year, gpa, amount, reason } = req.body;
    const appId = 'APP-' + Math.floor(1000 + Math.random() * 9000);
    
    DB.applications.set(appId, {
      id: appId,
      trustId, year, gpa, amount, reason,
      status: 'pending',
      timeline: [
        { state: 'pending', date: new Date().toISOString() }
      ]
    });
    
    res.json({ success: true, applicationId: appId });
  });

  app.get('/api/applications/tracker/:id', (req, res) => {
    // Note: User can search by appId or trustId
    const term = req.params.id;
    let found = null;
    for (const [appId, app] of DB.applications.entries()) {
      if (appId === term || app.trustId === term) {
        found = app;
        break;
      }
    }
    
    if (!found) {
      return res.status(404).json({ error: 'Application not found' });
    }
    
    res.json(found);
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

