# Deployment guide — Budget 2026

One numbered list. Do every step. Don't skip. Total time: ~60 minutes.

You'll need: a credit/debit card, an email address, and this Mac.

---

## A. Anthropic API key

1. Open <https://console.anthropic.com/login> in your browser.
2. Click **Sign up**.
3. Type your email. Click **Continue with email**.
4. Open your email inbox in another tab.
5. Find the email from Anthropic. Click the verification link inside.
6. Back in the browser tab, fill in your name and country.
7. Click **Continue**.
8. You should now see the Anthropic Console dashboard.
9. Open <https://console.anthropic.com/settings/billing> in a new tab.
10. Click **Add payment method**.
11. Enter your credit card details.
12. Click **Save**.
13. Click **Add credits**.
14. Click **$5** (or higher if you want).
15. Click **Add credit**.
16. Confirm the charge with your card.
17. You should now see "Credit balance: $5.00" or higher.
18. Open <https://console.anthropic.com/settings/limits> in a new tab.
19. Find **Monthly spend limit**. Click **Edit** (or **Set limit**).
20. Type `20`.
21. Click **Save**.
22. Open <https://console.anthropic.com/settings/keys> in a new tab.
23. Click **Create Key** at the top right.
24. In the **Name** field, type `budget2026-prod`.
25. Leave Workspace as **Default**.
26. Leave Environment as **Production**.
27. Click **Add**.
28. A dialog opens showing your key starting with `sk-ant-…`.
29. Click the **copy icon** next to the key.
30. Press `⌘+Space` on your Mac. Type `TextEdit`. Press Enter.
31. In TextEdit, click **New Document** if asked.
32. Press `⌘+V` to paste the key.
33. Press `⌘+S`. Name the file `apikey-temp`. Save location: **Desktop**. Click **Save**.
34. Close TextEdit.
35. Go back to the Anthropic dialog. Click **Done** or close the dialog.

---

## B. Move the project files out of the cache folder

36. Click the Finder icon in your Dock (the smiling face).
37. In Finder, press `⌘+Shift+G`.
38. In the box that appears, paste exactly: `~/Documents`
39. Press Enter.
40. Right-click in any empty space in the Documents window.
41. Click **New Folder**.
42. Type `budget2026-site`.
43. Press Enter.
44. Press `⌘+Shift+G` again.
45. Paste exactly: `~/Library/Caches/com.apple.SwiftUI.Drag-E266AF55-3669-4A15-9997-0890FAE030CB/calculator/project`
46. Press Enter.
47. Press `⌘+A` to select all files.
48. Press `⌘+C` to copy.
49. Press `⌘+Shift+G` again.
50. Paste exactly: `~/Documents/budget2026-site`
51. Press Enter.
52. Press `⌘+V` to paste the files.
53. Wait for the copy to finish (5–10 seconds).
54. In the `budget2026-site` folder, the live deployment uses these key files:
    - **`index.html`** — the full retrospective; this is the homepage visitors land on.
    - **`podroben.html`** — a tiny HTML page that 301-redirects to `/`. Kept so old `/podroben` links from social posts still work.
    - **`_redirects`** — a one-line server config that tells Cloudflare Pages / Netlify to permanently redirect any request for `/podroben`, `/podroben.html`, or `/podroben/` to `/`.
    All three must be present.
55. *(Steps 55–59 from older versions of this guide asked you to rename `Calculator.html` to `index.html` — that's already been done for you. Skip ahead to step 60.)*
60. Right-click `Calculator.original.html` (if present). Click **Move to Bin**.
61. Right-click the `screenshots` folder (if present). Click **Move to Bin**.
62. Right-click the `uploads` folder (if present). Click **Move to Bin**.
63. Right-click `budget_data.xlsx` (if present). Click **Move to Bin**.

---

## C. GitHub account

64. Open <https://github.com/signup> in your browser.
65. Type your email. Click **Continue**.
66. Type a strong password. Click **Continue**.
67. Type a username (must be unique; e.g. `aleksey-bg-2026`). Click **Continue**.
68. Solve the verification puzzle.
69. Click **Create account**.
70. Open your email inbox.
71. Find the email from GitHub. Click the verification link.
72. Back in GitHub, when asked "How will you primarily use GitHub?": click **Personal project**. Click **Continue**.
73. Pick the **Free** plan.

---

## D. GitHub Desktop app

74. Open <https://desktop.github.com> in your browser.
75. Click **Download for macOS**.
76. Open the **Downloads** folder in Finder.
77. Double-click `GitHub Desktop.zip` (it auto-extracts).
78. Drag the **GitHub Desktop** icon into your **Applications** folder.
79. Open **Applications** in Finder.
80. Double-click **GitHub Desktop**.
81. If macOS warns "downloaded from the internet", click **Open**.
82. In GitHub Desktop, click **Sign in to GitHub.com**.
83. Your browser opens. Click **Authorize Desktop**.
84. The browser asks "Open GitHub Desktop?". Click **Open GitHub Desktop**.
85. Back in the app, click **Continue** on the "Configure Git" screen.
86. Click **Finish**.

---

## E. Make a git repository for your project

87. In GitHub Desktop top menu, click **File**.
88. Click **Add local repository…**.
89. Click **Choose…**.
90. Navigate to **Documents → budget2026-site**.
91. Click **Select Folder**.
92. You'll see a yellow warning. Click the highlighted text **create a repository**.
93. In the **Name** field, you'll see `budget2026-site` already filled in.
94. In the **Description** field, type `Budget 2026 retrospective + AI assistant`.
95. Leave **Initialize with a README** unchecked.
96. Set **Git Ignore** to **None**.
97. Set **License** to **MIT License**.
98. Click **Create Repository**.
99. You should see all your files listed in the left "Changes" panel.
100. At the bottom-left, click in the **Summary** field.
101. Type `Initial commit`.
102. Click **Commit to main**.
103. At the top of the app, click **Publish repository**.
104. In the dialog, leave **Name** as `budget2026-site`.
105. Uncheck **Keep this code private** (recommended for a public civic site).
106. Click **Publish Repository**.
107. Wait ~5 seconds.
108. Open <https://github.com> in your browser.
109. Click your profile icon top-right → **Your repositories**.
110. You should see `budget2026-site`. Click it.
111. Confirm you see `index.html`, the `functions` folder, and the images.

---

## F. Cloudflare account

112. Open <https://dash.cloudflare.com/sign-up> in your browser.
113. Type your email and a strong password.
114. Click **Sign Up**.
115. Open your email inbox.
116. Find the email from Cloudflare. Click the verification link.
117. Back in Cloudflare, if asked to add a domain, click **Skip** or close the prompt.
118. If asked about a plan, pick **Free**.
119. You should now see the Cloudflare dashboard.

---

## G. Deploy your site to Cloudflare Pages

120. Open <https://dash.cloudflare.com/?to=/:account/workers-and-pages> in your browser.
121. Click the **Pages** tab near the top.
122. Click **Create application**.
123. Click the **Pages** tab if not already selected.
124. Click **Connect to Git**.
125. Click **Connect GitHub**.
126. A GitHub popup appears. Click **Authorize Cloudflare Pages**.
127. GitHub asks where to install. Click your username.
128. Select **Only select repositories**.
129. In the dropdown, select `budget2026-site`.
130. Click **Install & Authorize**.
131. If asked for your GitHub password again, type it.
132. The browser returns to Cloudflare.
133. You should see `your-username/budget2026-site` listed. Click it.
134. Click **Begin setup**.
135. In the **Project name** field, type `budget2026`.
136. Leave **Production branch** as `main`.
137. In the **Framework preset** dropdown, select **None**.
138. Leave **Build command** completely empty.
139. Leave **Build output directory** as `/`.
140. Do NOT expand the Environment variables section yet.
141. Click **Save and Deploy**.
142. Wait ~30–60 seconds. A live build log shows progress.
143. When you see "🎉 Success!", click **Continue to project**.
144. You should see your live URL: `https://budget2026.pages.dev`.

---

## H. Add the API key

145. On the project page, click **Settings** at the top.
146. In the left sub-menu, click **Variables and Secrets** (or **Environment variables**).
147. Make sure the **Production** tab is selected.
148. Click **Add variable**.
149. In the **Type** dropdown, select **Secret**.
150. In the **Variable name** field, type exactly: `ANTHROPIC_API_KEY`
151. Open `apikey-temp.txt` on your Desktop in TextEdit.
152. Press `⌘+A` to select the key. Press `⌘+C` to copy.
153. Back in Cloudflare, click in the **Value** field. Press `⌘+V` to paste.
154. Click **Save**.
155. You should see `ANTHROPIC_API_KEY • Encrypted` in the list.
156. Click **Deployments** at the top.
157. Find the most recent row (top of list, marked "Production").
158. Click the **⋯** (three dots) at the right of the row.
159. Click **Retry deployment**.
160. Click **Confirm**.
161. Wait ~30 seconds for the build to finish.

---

## I. Test the chatbot

162. Open `https://budget2026.pages.dev` in a new tab.
163. Wait for the page to load.
164. Click the gold circle button at the bottom-right corner.
165. The chat panel opens.
166. Click the suggestion **"Кои са най-големите пера в бюджета?"**.
167. Wait ~3 seconds.
168. You should see a real Bulgarian-language answer.
169. Type a follow-up: `А защо МВР е толкова голямо?`
170. Press Enter.
171. You should see another reply.

✅ **If both replies appear correctly: the chatbot is live and working.**

❌ **If you see a red error**: skip to the Troubleshooting section at the bottom.

---

## J. Rate limiting (optional but recommended)

172. Open <https://dash.cloudflare.com/?to=/:account/workers/kv/namespaces>.
173. Click **Create a namespace**.
174. In the **Namespace Name** field, type `budget2026-rate-limit`.
175. Click **Add**.
176. Open <https://dash.cloudflare.com/?to=/:account/workers-and-pages>.
177. Click the **Pages** tab.
178. Click `budget2026`.
179. Click **Settings** at the top.
180. In the left sub-menu, click **Functions** (or **Bindings**).
181. Scroll to **KV namespace bindings**.
182. Click **Add binding**.
183. In the **Variable name** field, type exactly: `RATE_LIMIT_KV`
184. In the **KV namespace** dropdown, select `budget2026-rate-limit`.
185. Click **Save**.
186. Click **Deployments** at the top.
187. Click **⋯** on the latest row → **Retry deployment** → **Confirm**.
188. Wait ~30 seconds.

✅ **Each visitor's IP can now send max 30 chat messages per hour.**

---

## K. Custom domain (optional, for `.bg`)

189. Open <https://www.register.bg> in your browser.
190. Search for `budget2026.bg`.
191. If available, buy it. Pay (~30 BGN/year).
192. Wait for register.bg's confirmation email.
193. Open <https://dash.cloudflare.com/?to=/:account/add-site>.
194. Type `budget2026.bg`. Click **Continue**.
195. Pick the **Free** plan. Click **Continue**.
196. Cloudflare scans for DNS records. Click **Continue**.
197. Cloudflare displays two nameservers, e.g. `ada.ns.cloudflare.com` and `bob.ns.cloudflare.com`.
198. Copy both into TextEdit temporarily.
199. Open <https://www.register.bg>. Log in.
200. Click your domain. Find **DNS Servers** (or **DNS сървъри**).
201. Click **Edit**.
202. Replace the existing nameservers with Cloudflare's two values.
203. Click **Save**.
204. Back in Cloudflare, click **Done, check nameservers**.
205. Wait. Cloudflare emails you (1–24 hours later) when ready.
206. When you receive the email, open <https://dash.cloudflare.com/?to=/:account/workers-and-pages>.
207. Click **Pages** → `budget2026`.
208. Click **Custom domains** at the top.
209. Click **Set up a custom domain**.
210. Type `budget2026.bg`.
211. Click **Continue**.
212. Click **Activate domain**.
213. Wait 1–5 minutes for HTTPS to provision.
214. Open `https://budget2026.bg`.
215. The site should load with a padlock in the address bar.
216. Repeat steps 208–213 with `www.budget2026.bg` to also serve the `www.` version.

---

## L. Custom domain (optional, for `.com / .org / .eu / .net / .info`)

If you want a non-`.bg` domain, this path is much simpler:

189. Open <https://dash.cloudflare.com/?to=/:account/registrar/register>.
190. Type `budget2026` (or your preferred name).
191. Pick a TLD (e.g. `.org`, `.eu`).
192. Click **Purchase**.
193. Pay.
194. Open <https://dash.cloudflare.com/?to=/:account/workers-and-pages>.
195. Click **Pages** → `budget2026`.
196. Click **Custom domains** at the top.
197. Click **Set up a custom domain**.
198. Type your new domain. Click **Continue** → **Activate domain**.
199. Wait 1–5 minutes.
200. Open `https://yourdomain.com`. The site should load.

---

## M. Cleanup

201. On your Desktop, find `apikey-temp.txt`.
202. Right-click it. Click **Move to Bin**.
203. In Finder menu bar: **Finder → Empty Bin**.
204. Click **Empty Bin** in the confirmation.
205. Open <https://github.com/your-username/budget2026-site> in your browser.
206. At the top of the file list, click the magnifying-glass icon (or press `/`).
207. Type `sk-ant-`.
208. Press Enter.
209. The result should be **0 matches**. If it shows a match, jump to the troubleshooting section about leaked keys immediately.

---

## N. Updating the site later

When you want to change anything:

1. Edit the file in `~/Documents/budget2026-site` with TextEdit or VS Code.
2. Open **GitHub Desktop**.
3. Bottom-left, type a short summary of what you changed.
4. Click **Commit to main**.
5. Top bar, click **Push origin**.
6. Wait ~30 seconds.
7. Refresh your live site to see the change.

---

# Troubleshooting

## Chatbot shows "Грешка при свързване / Connection error"

1. Open <https://dash.cloudflare.com/?to=/:account/workers-and-pages>.
2. Click **Pages** → `budget2026`.
3. Click **Settings** → **Variables and Secrets**.
4. Confirm `ANTHROPIC_API_KEY` is in the list, marked **Encrypted**.
5. If missing: redo steps 145–155.
6. Click **Deployments**. Note the timestamp of the latest deployment.
7. If it's older than when you added the variable: redo steps 156–161.
8. If still failing, click **Functions** → **Real-time logs**.
9. Send a test message in the chatbot.
10. Watch the log. If you see `401 Unauthorized`: your API key is wrong. Create a new one (steps 22–34) and update Cloudflare (steps 145–161).

## Cloudflare deploy fails

1. Click the failed deployment in **Deployments** → **Build log**.
2. Look at the error. Most common: missing `index.html` because you forgot the rename.
3. Open Finder → `~/Documents/budget2026-site`. Confirm `index.html` exists.
4. If still named `Calculator.html`: rename it (steps 54–58).
5. Open GitHub Desktop. Commit + push the change.
6. Cloudflare will auto-redeploy.

## I leaked my API key (committed to public GitHub)

1. Open <https://console.anthropic.com/settings/keys> immediately.
2. Find the leaked key. Click **Revoke**.
3. Create a new key (steps 22–34).
4. Update Cloudflare with the new key (steps 145–161).
5. The old key is still in your GitHub history, but it's now useless because it's revoked.
6. Optionally, delete the GitHub repository entirely and re-push from GitHub Desktop with a fresh `Initial commit`.

## Custom `.bg` domain stays "pending" >24 hours

1. Open <https://www.register.bg>. Log in.
2. Click your domain → **DNS Servers**.
3. Confirm the two values match what Cloudflare gave you.
4. If they don't match: re-enter the Cloudflare values, save.
5. If you can't find the DNS Servers field: email register.bg support with your domain and ask them to set the nameservers for you.

---

# When everything works

You should be able to check off all of these:

- [ ] `https://budget2026.pages.dev` loads the page
- [ ] Click the chat button → bot replies in Bulgarian
- [ ] Switch to EN → bot replies in English on next message
- [ ] `apikey-temp.txt` is gone from your Desktop
- [ ] GitHub repo search for `sk-ant-` returns 0 results
- [ ] (Optional) Custom domain serves the site
- [ ] (Optional) KV rate limiting bound

If any are unchecked, scroll back up and redo that section.
