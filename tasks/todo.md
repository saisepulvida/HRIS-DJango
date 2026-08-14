# Task: Login/Signup/Dashboard (Django Templates + Bootstrap 5)

## Plan
- [ ] Update `config/settings.py`: `LOGIN_URL`, `LOGIN_REDIRECT_URL`, `LOGOUT_REDIRECT_URL`, project `templates/` dir
- [ ] Create `core` app (dashboard + root redirect view), add to `INSTALLED_APPS`
- [ ] Add `SignupForm` (extends `UserCreationForm`, custom `User`, adds email) + signup view in `accounts`
- [ ] Wire URLs: root -> `core`, `django.contrib.auth.urls` for login/logout, `accounts` signup
- [ ] Build `templates/base.html` (Bootstrap 5 CDN, navbar, messages)
- [ ] Build `registration/login.html`, `registration/signup.html`, `dashboard.html`
- [ ] Verify: signup -> login -> dashboard (shows no-profile state) -> logout -> dashboard redirects to login
- [ ] Verify: dashboard shows Employee + Attendance state correctly when a profile exists

## Review
(fill in after completion)
