# Hosting this site on AWS S3

Files in this folder: `index.html` (Home), `contact.html` (Contact Us), `style.css`, `script.js`.

## 1. Create the bucket
1. Go to **S3** in the AWS Console → **Create bucket**.
2. Name it after your site, e.g. `rohan-deshmukh-resume.com` (bucket names must be globally unique).
3. Uncheck **Block all public access** (you'll allow public read access in step 3).
4. Leave the rest as default and create the bucket.

## 2. Enable static website hosting
1. Open the bucket → **Properties** tab → scroll to **Static website hosting** → **Edit**.
2. Select **Enable**.
3. Index document: `index.html`
4. Error document: `contact.html` (or create a dedicated `error.html`)
5. Save. AWS will show you a **bucket website endpoint** URL — copy it.

## 3. Upload the files
1. Go to the **Objects** tab → **Upload**.
2. Add `index.html`, `contact.html`, `style.css`, `script.js` (and any images).
3. Upload.

## 4. Set the bucket policy for public access
Go to **Permissions** → **Bucket Policy** → paste (replace `YOUR-BUCKET-NAME`):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
    }
  ]
}
```

## 5. Test it
Open the **bucket website endpoint** URL from step 2 in a browser. You should see the Home page, and the nav link should take you to Contact Us.

## 6. (Optional) Custom domain
Point a Route 53 record — or your domain registrar's CNAME/A record — at the S3 website endpoint, or put CloudFront in front of the bucket for HTTPS and caching.
