# 📧 Email Form Setup Guide

Complete instructions to make your contact form send real emails.

---

## 🎯 Quick Summary

Your contact form is **ready to use**! You just need to configure EmailJS credentials. Takes about 5-10 minutes.

---

## ✅ Step-by-Step Setup

### **Step 1: Sign Up for EmailJS (FREE)**

1. Go to **[emailjs.com](https://www.emailjs.com/)**
2. Click **"Sign Up"** (free plan included)
3. Complete email verification
4. Log in to your dashboard

---

### **Step 2: Create Email Service**

1. In EmailJS Dashboard, go to **Email Services**
2. Click **"Add New Service"**
3. **Choose your email provider:**
   - ✅ **Gmail** (recommended)
   - Outlook
   - Yahoo
   - Other SMTP providers

4. **For Gmail:**
   - Click "Connect Gmail"
   - Authorize EmailJS to use your Gmail
   - Note: If using 2FA, use an [App Password](https://myaccount.google.com/apppasswords)

5. Click **"Create Service"**
6. **Copy your Service ID** → Save it (format: `service_xxxxxxxxxxxxx`)

---

### **Step 3: Create Email Template**

1. Go to **Email Templates**
2. Click **"Create New Template"**
3. **Fill in the template:**

   **Subject:** `New Contact Form Submission: {{subject}}`
   
   **Body:**
   ```
   You have a new message from {{name}}
   
   From: {{from_email}}
   
   Subject: {{subject}}
   
   Message:
   {{message}}
   ```

4. Click **"Save Template"**
5. **Copy your Template ID** → Save it (format: `template_xxxxxxxxxxxxx`)

---

### **Step 4: Get Your Public Key**

1. Go to **Account** → **General**
2. Find **Public Key**
3. **Copy your Public Key** → Save it (format: `xxxxxxxxxxxxxxxxxx`)

---

### **Step 5: Configure Your Portfolio**

#### **For Local Development:**

1. Open your portfolio folder
2. Create a file named `.env.local` in the root:

   ```
   VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
   VITE_EMAILJS_SERVICE_ID=your_service_id_here
   VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
   ```

3. **Replace the values** with your actual credentials from Steps 2-4

4. **Save the file**

#### **For Production (Vercel):**

1. Go to **Vercel Dashboard** → Your Project
2. Click **Settings** → **Environment Variables**
3. Add three variables:
   - `VITE_EMAILJS_PUBLIC_KEY` = `service_xxxxx`
   - `VITE_EMAILJS_SERVICE_ID` = `template_xxxxx`
   - `VITE_EMAILJS_TEMPLATE_ID` = `your_public_key`
4. Click **Save**
5. **Redeploy** your project

---

### **Step 6: Test Your Contact Form**

1. Start dev server: `npm run dev`
2. Navigate to **Contact section** on http://localhost:5175
3. Fill in the contact form:
   - Name: `Test User`
   - Email: `test@example.com`
   - Subject: `Test Message`
   - Message: `This is a test`
4. Click **"Send Message"**
5. Check your email inbox (and spam folder)

**Expected result:** ✅ You receive an email from your contact form!

---

## 🔧 Troubleshooting

### **Form shows "Failed to send message"**

**Solution:**
- Verify environment variables are set correctly in `.env.local`
- Check Service ID, Template ID, and Public Key match EmailJS dashboard
- Restart dev server: `npm run dev`
- Check browser console (F12) for error messages

### **Email goes to spam/junk folder**

**Solution:**
- Mark as "Not Spam" in your email
- EmailJS adds SPF/DKIM automatically
- Most providers will learn to trust it after a few emails

### **"Configuration missing" error**

**Solution:**
- Ensure `.env.local` file exists in your portfolio root
- Verify all three variables are present
- Don't restart just `.env` - it needs to be `.env.local`
- Restart dev server after creating/updating `.env.local`

### **Wrong email receiving the messages**

**Solution:**
- In `CommunicationConsole.jsx` line 20, it sends to `portfolio.email`
- Update `src/data/portfolio.js`:
  ```javascript
  email: 'your-email@gmail.com', // Change to your actual email
  ```

---

## 📋 Credentials Reference

**Where to find each credential:**

| Credential | Location | Format |
|-----------|----------|--------|
| **Public Key** | Account → General | `xxxxxxxxxxxxxxxxxx` (32 chars) |
| **Service ID** | Email Services → Your Service | `service_xxxxxxxxxxxxx` |
| **Template ID** | Email Templates → Your Template | `template_xxxxxxxxxxxxx` |

---

## 🚀 After Setup

**Your contact form will:**
- ✅ Accept visitor messages
- ✅ Send emails to your inbox
- ✅ Show success message to visitor
- ✅ Clear form after submission

**Advanced options:**
- Send confirmation email to visitor
- Add attachments (files)
- Integrate with Slack notifications
- Set up auto-responder

See [EmailJS documentation](https://www.emailjs.com/docs/) for advanced features.

---

## 🔐 Security Note

Your `.env.local` file is:
- ❌ **NOT** committed to GitHub (it's in `.gitignore`)
- ✅ **Secure** - only on your local machine
- ✅ **Safe** - EmailJS validates all requests with Public Key

For production (Vercel), use Environment Variables in dashboard, not in code.

---

## ✨ Summary

1. ✅ Sign up for EmailJS (free)
2. ✅ Create Email Service
3. ✅ Create Email Template
4. ✅ Get Public Key, Service ID, Template ID
5. ✅ Create `.env.local` with credentials
6. ✅ Test the contact form
7. ✅ Deploy to production

**Done!** Your contact form is now fully functional. 🎉

---

**Need help?**
- EmailJS Support: [emailjs.com/support](https://www.emailjs.com/support)
- Template Guide: [EmailJS Docs](https://www.emailjs.com/docs)
- Common Issues: [FAQ](https://www.emailjs.com/faq)
