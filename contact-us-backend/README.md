# Contact form backend

Run the backend from this directory:

```sh
npm install
npm start
```

Create a `.env` file in this directory with these settings:

```env
EMAIL_USER=your-gmail-address
EMAIL_PASS=your-gmail-app-password
ADMIN_EMAIL=destination-address
```

`EMAIL_PASS` must be a Google app password for the sending Gmail account. Keep `.env` private; it is excluded by `.gitignore`.
