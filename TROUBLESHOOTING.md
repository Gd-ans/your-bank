# Troubleshooting Guide

## ERR_BLOCKED_BY_CLIENT Error

If you're seeing `ERR_BLOCKED_BY_CLIENT` error, this is typically caused by:

### 1. Ad Blockers (Most Common)
Ad blockers like uBlock Origin, AdBlock Plus, etc. often block Firebase requests.

**Solution:**
- Disable your ad blocker for this site
- Or add an exception for `firestore.googleapis.com` and `firebaseapp.com`
- Try using a different browser or incognito mode

### 2. Browser Extensions
Some privacy or security extensions block Firebase.

**Solution:**
- Temporarily disable extensions one by one to identify the culprit
- Check Privacy Badger, Ghostery, or similar extensions

### 3. Firestore Security Rules
Make sure your Firestore security rules allow writes.

**Check in Firebase Console:**
1. Go to **Firestore Database** > **Rules**
2. Make sure you have rules like:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /locations/{document=**} {
      allow read, write: if true;  // For testing
    }
  }
}
```

3. Click **Publish**

### 4. CORS Issues
If running from `file://` protocol, use a local server instead.

**Solution:**
- Use a local development server:
  - Python: `python -m http.server 8000`
  - Node.js: `npx http-server`
  - VS Code: Use Live Server extension
- Then access via `http://localhost:8000`

### 5. Network/Firewall
Corporate firewalls or network settings might block Firebase.

**Solution:**
- Try from a different network
- Check if firewall is blocking `firestore.googleapis.com`

## Other Common Issues

### Permission Denied
- Check Firestore security rules
- Make sure Firestore is enabled in Firebase Console

### Location Not Working
- Make sure you're using HTTPS or localhost (geolocation requires secure context)
- Check browser permissions for location access

### Module Import Errors
- Make sure you're using a local server (not `file://`)
- Check browser console for CORS errors
- Verify all file paths are correct

## Quick Test Steps

1. **Disable all browser extensions** and try again
2. **Check Firestore rules** in Firebase Console
3. **Use a local server** instead of opening HTML directly
4. **Check browser console** for detailed error messages
5. **Try incognito/private mode** to rule out extension issues

