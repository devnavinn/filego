import type { ToolContent } from "./types"

export const developerToolsContent: Record<string, ToolContent> = {
    "jwt-decoder": {
        processing: "browser",
        intro: [
            "JWT Decoder shows what's inside a JSON Web Token: the header (algorithm and token type), the payload claims (user ID, roles, scopes, issuer) and the issued-at, not-before and expiry times as readable dates. It also tells you whether the token has expired.",
            "It's the quickest way to debug a 401 error, check which scopes a token carries, or confirm when a session ends.",
        ],
        howToTitle: "How to decode a JWT",
        steps: [
            "Paste the token. A leading \"Bearer \" is stripped automatically.",
            "Read the header and payload, decoded as JSON.",
            "Check the Expires line to see whether the token is still valid.",
        ],
        tips: [
            "Decoding isn't verifying. Anyone can read a JWT's payload, so never put secrets in it, and always verify the signature on your server.",
            "Real tokens are credentials. This tool decodes them in your browser, but avoid pasting production tokens into online tools that send them to a server.",
        ],
        faqs: [
            {
                q: "Does this verify the JWT signature?",
                a: "No. It decodes the header and payload only. Verifying needs the secret or public key, which should stay on your server.",
            },
            {
                q: "Is my token sent anywhere?",
                a: "No. Decoding happens in your browser.",
            },
            {
                q: "Why is the payload readable without a key?",
                a: "A JWT is base64url-encoded, not encrypted. The signature only proves it hasn't been changed. It doesn't hide the contents.",
            },
        ],
    },

    "url-encoder-decoder": {
        processing: "browser",
        intro: [
            "URL Encoder / Decoder converts text to and from percent-encoding, the %20-style format URLs use for spaces and special characters. Use it to build query strings, read encoded tracking links, or debug redirect URLs.",
            "Component mode (encodeURIComponent) encodes everything, including / ? & =, which is right for a single query value. Full URI mode (encodeURI) keeps the URL structure intact.",
        ],
        howToTitle: "How to encode or decode a URL",
        steps: [
            "Paste a URL or a piece of text.",
            "Choose Encode or Decode, and Component or Full URI.",
            "Copy the result, or use \"Swap & convert result\" to run it the other way.",
        ],
        tips: [
            "Encode each query value with Component mode, not the whole URL, or the & and = separators get encoded too.",
            "A + in a query string sometimes means a space (form encoding). This tool follows the URL standard, where only %20 is a space.",
        ],
        faqs: [
            {
                q: "What's the difference between Component and Full URI?",
                a: "Component encodes reserved characters such as / ? & = #. Full URI leaves them alone so a complete URL still works.",
            },
            {
                q: "Is my text sent anywhere?",
                a: "No. Encoding happens in your browser.",
            },
        ],
    },

    "regex-tester": {
        processing: "browser",
        intro: [
            "Regex Tester runs a regular expression against your sample text and highlights every match live as you type. You can toggle the g, i, m and s flags. It uses JavaScript's regex engine, the same one as in browsers and Node.js.",
            "Use it to build patterns for form validation (PAN, GSTIN, phone numbers, PIN codes), log parsing, or search-and-replace.",
        ],
        howToTitle: "How to test a regex",
        steps: [
            "Enter your pattern, without the surrounding slashes.",
            "Toggle flags: g (all matches), i (ignore case), m (multiline ^ and $), s (dot matches newlines).",
            "Paste test text and look at the highlighted matches.",
            "Use Copy regex when it works.",
        ],
        tips: [
            "Example: an Indian PIN code is ^[1-9][0-9]{5}$, and a PAN is ^[A-Z]{5}[0-9]{4}[A-Z]$.",
            "Python, Java and PCRE differ from JavaScript in a few features (such as lookbehind support and named group syntax), so test there too if you're porting.",
        ],
        faqs: [
            {
                q: "Which regex flavour does it use?",
                a: "JavaScript (ECMAScript), as used in browsers and Node.js.",
            },
            {
                q: "Is my text uploaded?",
                a: "No. Matching runs in your browser.",
            },
        ],
    },

    "uuid-generator": {
        processing: "browser",
        intro: [
            "UUID Generator creates random version 4 UUIDs (RFC 4122), from 1 to 100 at a time, in lowercase or uppercase, with or without hyphens. Use them as database IDs, test data, idempotency keys or file names.",
        ],
        howToTitle: "How to generate UUIDs",
        steps: [
            "Set how many you need (1–100).",
            "Choose lowercase or UPPERCASE, and whether to keep or remove hyphens.",
            "Click Generate, then copy one or Copy all.",
        ],
        tips: [
            "v4 UUIDs come from your browser's cryptographically secure random generator. The chance of a collision is negligible.",
            "If you need IDs that sort by creation time (good for database indexes), consider UUID v7 or ULID in your app.",
        ],
        faqs: [
            {
                q: "Are these UUIDs truly unique?",
                a: "They're random 122-bit values. The odds of two ever matching are astronomically small.",
            },
            {
                q: "Are they generated on a server?",
                a: "No. They're created in your browser.",
            },
        ],
    },

    "timestamp-converter": {
        processing: "browser",
        intro: [
            "Timestamp Converter turns Unix timestamps into readable dates and back. It shows the same moment in ISO 8601, UTC, your local time zone and relative time (\"3 hours ago\"), and handles both seconds and milliseconds.",
        ],
        howToTitle: "How to convert a Unix timestamp",
        steps: [
            "Paste a timestamp, such as 1735689600, or pick a date and time.",
            "Read all the formats at once.",
            "Use \"Use current time\" to get the timestamp for now.",
        ],
        tips: [
            "10 digits is seconds and 13 digits is milliseconds. JavaScript's Date.now() returns milliseconds, and most databases and APIs use seconds.",
            "Local time is shown in your device's time zone (IST for most visitors in India).",
        ],
        faqs: [
            {
                q: "Is my timestamp in seconds or milliseconds?",
                a: "Count the digits: about 10 for seconds and 13 for milliseconds for current dates. The converter shows both.",
            },
            {
                q: "Which time zone is used?",
                a: "Results are shown in UTC and in your device's local time zone.",
            },
        ],
    },

    "sql-formatter": {
        processing: "browser",
        intro: [
            "SQL Formatter rewrites a SQL query with consistent indentation and line breaks so it's easy to read and review. It understands the syntax of Standard SQL, MySQL, PostgreSQL, MariaDB, SQLite, SQL Server (T-SQL), BigQuery, Redshift and Snowflake.",
            "You can keep your keyword case or convert keywords to UPPERCASE.",
        ],
        howToTitle: "How to format SQL",
        steps: [
            "Paste a query.",
            "Choose your database dialect and the keyword case.",
            "Copy the formatted SQL.",
        ],
        tips: [
            "Pick the right dialect. Things like backtick identifiers (MySQL) and square brackets (SQL Server) are only understood in their own dialect.",
            "Formatting doesn't change what the query does, only how it looks.",
        ],
        faqs: [
            {
                q: "Does it check my SQL for errors?",
                a: "It formats the query but doesn't run or validate it against a database.",
            },
            {
                q: "Is my query sent to a server?",
                a: "No. Formatting happens in your browser, so table names and data in queries stay private.",
            },
        ],
    },

    "code-beautifier": {
        processing: "browser",
        intro: [
            "Code Beautifier reformats minified or messy JavaScript, TypeScript, JSON, CSS and HTML into clean, consistently indented code, with 2 or 4 spaces. Use it to read a minified script, tidy a copied snippet, or make a template readable.",
        ],
        howToTitle: "How to beautify code",
        steps: [
            "Choose the language.",
            "Choose the indent size.",
            "Paste your code and copy the beautified result.",
        ],
        tips: [
            "Beautifying minified code restores the layout but not the original variable names.",
            "For a project, use Prettier in your editor so formatting stays consistent automatically.",
        ],
        faqs: [
            {
                q: "Which languages are supported?",
                a: "JavaScript/TypeScript, JSON, CSS and HTML.",
            },
            {
                q: "Is my code uploaded?",
                a: "No. It's formatted in your browser.",
            },
        ],
    },

    "qr-code-generator": {
        processing: "browser",
        intro: [
            "QR Code Generator turns any text or link into a QR code PNG. Use it for a website, Google review link, Wi-Fi details, a menu, a payment link or event details. Codes are generated on your device and never expire, because the content is stored in the code itself.",
            "Choose the size (200 to 600 px) and the error-correction level. Higher levels keep the code scannable even if part of it is damaged or covered.",
        ],
        howToTitle: "How to create a QR code",
        steps: [
            "Enter a URL or any text.",
            "Choose the error correction (Low 7%, Medium 15%, Quartile 25% or High 30%) and the size.",
            "Click Download PNG.",
        ],
        tips: [
            "Shorter content makes a simpler, easier-to-scan code. Use a short link for long URLs.",
            "Use High error correction for printed codes that may get scratched or folded.",
            "Always test-scan a printed QR code before you print hundreds.",
        ],
        faqs: [
            {
                q: "Do these QR codes expire?",
                a: "No. They're static codes: the link or text is encoded directly, with no redirect service involved.",
            },
            {
                q: "Can I track scans?",
                a: "No. Static codes don't pass through a tracking server. If you need scan stats, encode a link that has UTM parameters and check your analytics.",
            },
        ],
    },

    "qr-code-scanner": {
        processing: "browser",
        intro: [
            "QR Code Scanner reads a QR code with your device's camera or from an uploaded image, such as a screenshot of a QR code someone sent you. It shows the decoded content, lets you copy it, and opens links only when you choose to.",
        ],
        howToTitle: "How to scan a QR code online",
        steps: [
            "Click Start camera and allow camera access, or click Upload image.",
            "Point the camera at the code, or choose a screenshot or photo.",
            "Read the decoded result, then copy it or click Open link.",
        ],
        tips: [
            "Check where a link goes before opening it. QR codes are a common way to hide phishing links.",
            "If a code won't read, crop the image closer to the code and try again.",
        ],
        faqs: [
            {
                q: "Can I scan a QR code from a screenshot?",
                a: "Yes. Use Upload image and choose the screenshot.",
            },
            {
                q: "Is the camera feed or image uploaded?",
                a: "No. Decoding happens in your browser.",
            },
        ],
    },

    "website-to-markdown": {
        processing: "server",
        intro: [
            "Website to Markdown fetches a public web page and converts its content into clean Markdown, with headings, links, lists and code blocks. Use it to save an article to Obsidian or Notion, or to prepare page content for an AI prompt or a static site.",
        ],
        howToTitle: "How to convert a web page to Markdown",
        steps: [
            "Paste the page URL.",
            "Filego's server fetches the page, and your browser converts the HTML to Markdown after removing scripts and styles.",
            "Copy the Markdown or click Download .md.",
        ],
        tips: [
            "Only public pages work. Anything behind a login, or rendered entirely by JavaScript, may come back empty.",
            "Menus and footers are part of the page, so trim them from the result if you only want the article.",
            "Respect the site's copyright when you reuse content.",
        ],
        faqs: [
            {
                q: "Why does the server fetch the page?",
                a: "Browsers block pages from reading other websites directly (CORS), so Filego's server fetches the HTML and passes it back. Nothing is stored.",
            },
            {
                q: "Can it convert pages that need a login?",
                a: "No. The server sees the page as a logged-out visitor.",
            },
        ],
    },

    "lorem-ipsum-generator": {
        processing: "browser",
        intro: [
            "Lorem Ipsum Generator creates placeholder text for mockups, wireframes, templates and print layouts. You can generate a set number of paragraphs, sentences or words, optionally starting with the classic \"Lorem ipsum dolor sit amet…\" and wrapped in <p> tags for HTML.",
        ],
        howToTitle: "How to generate lorem ipsum",
        steps: [
            "Choose Paragraphs, Sentences or Words, and how many.",
            "Turn the classic opening and <p> tags on or off.",
            "Click Generate, then copy or download the text.",
        ],
        tips: [
            "Swap placeholder text for real content as early as you can, because real text often breaks layouts that lorem ipsum fits.",
        ],
        faqs: [
            {
                q: "What does lorem ipsum mean?",
                a: "It's scrambled Latin from Cicero's \"De finibus bonorum et malorum\" (45 BC), used as filler text since the 1500s because it looks like natural text without distracting meaning.",
            },
        ],
    },
}

export const securityToolsContent: Record<string, ToolContent> = {
    "sha256-generator": {
        processing: "browser",
        intro: [
            "SHA256 Generator creates the SHA-256 hash of any text, and shows MD5, SHA-1, SHA-384 and SHA-512 alongside, as you type. Hashes are used to compare values without revealing them, build API signatures, and check data integrity.",
        ],
        howToTitle: "How to generate a SHA-256 hash",
        steps: [
            "Type or paste your text.",
            "Copy the SHA-256 value, or any other algorithm you need.",
        ],
        tips: [
            "Hashing is one-way: you can't get the text back from a hash.",
            "Don't store passwords as plain SHA-256. Use a slow password hash such as bcrypt, scrypt or Argon2 in your app.",
            "To hash a file instead of text, use the File Checksum Generator.",
        ],
        faqs: [
            {
                q: "Can a SHA-256 hash be decrypted?",
                a: "No. SHA-256 is a one-way hash, not encryption. Short or common inputs can be guessed, though, so don't rely on it to hide simple values.",
            },
            {
                q: "Is my text sent anywhere?",
                a: "No. Hashes are computed in your browser with the Web Crypto API.",
            },
        ],
    },

    "md5-generator": {
        processing: "browser",
        intro: [
            "MD5 Generator creates the MD5 hash of text instantly, with SHA-1, SHA-256, SHA-384 and SHA-512 shown alongside. MD5 is still common for checksums, cache keys and legacy systems that expect it.",
        ],
        howToTitle: "How to generate an MD5 hash",
        steps: [
            "Type or paste your text.",
            "Copy the MD5 hash (32 hexadecimal characters).",
        ],
        tips: [
            "MD5 is broken for security: collisions can be created deliberately. Use SHA-256 for anything security-related.",
            "Hashes change completely with any change in input, including a trailing space or newline.",
        ],
        faqs: [
            {
                q: "Is MD5 secure?",
                a: "Not for security. It's fine for spotting accidental changes, but use SHA-256 or better for signatures and integrity checks that need to resist attack.",
            },
            {
                q: "Is my text uploaded?",
                a: "No. Hashing happens in your browser.",
            },
        ],
    },

    "password-generator": {
        processing: "browser",
        intro: [
            "Password Generator creates random passwords using your browser's cryptographically secure random number generator. Choose a length from 6 to 64 characters, which character types to include, and whether to exclude look-alike characters (I, l, 1, O, 0).",
            "A strength meter estimates how hard the password would be to guess.",
        ],
        howToTitle: "How to generate a strong password",
        steps: [
            "Set the length. 16 or more is a good default.",
            "Choose uppercase, lowercase, numbers and symbols.",
            "Turn on \"Exclude ambiguous characters\" if you'll need to type the password by hand.",
            "Click Generate new password and copy it.",
        ],
        tips: [
            "Length matters more than complexity. A 20-character password with letters and numbers beats an 8-character one with symbols.",
            "Use a different password for every account, and keep them in a password manager.",
        ],
        faqs: [
            {
                q: "Are generated passwords stored or sent anywhere?",
                a: "No. They're generated in your browser and never leave your device.",
            },
            {
                q: "How long should my password be?",
                a: "At least 12 characters, and 16 or more for email, banking and other important accounts.",
            },
        ],
    },

    "file-checksum-generator": {
        processing: "browser",
        intro: [
            "File Checksum Generator calculates the MD5, SHA-1, SHA-256 and SHA-512 checksums of any file. Compare the result with the checksum a download page publishes to confirm the file arrived complete and wasn't tampered with.",
        ],
        howToTitle: "How to check a file's checksum",
        steps: [
            "Upload or drag in any file.",
            "Wait while it's hashed. Large files take a few seconds.",
            "Compare the value with the published checksum, usually SHA-256.",
        ],
        tips: [
            "Matching checksums mean the files are identical byte for byte. A single changed byte gives a completely different hash.",
            "Use SHA-256 when it's available. MD5 and SHA-1 can catch accidental corruption but not deliberate tampering.",
        ],
        faqs: [
            {
                q: "Is my file uploaded to calculate the checksum?",
                a: "No. The file is read and hashed in your browser, so it works for private files too.",
            },
            {
                q: "Which checksum should I compare?",
                a: "Whichever one the publisher lists. SHA-256 is the most common today.",
            },
        ],
    },

    "aes-encrypt-decrypt": {
        processing: "browser",
        intro: [
            "AES Encrypt / Decrypt protects text with a passphrase using AES-256-GCM. The key is derived from your passphrase with PBKDF2 (SHA-256, 150,000 iterations) and a random salt, and the output is a Base64 string you can paste into an email or note.",
            "Only someone with the same passphrase can decrypt it, using this tool.",
        ],
        howToTitle: "How to encrypt text with AES",
        steps: [
            "Choose Encrypt.",
            "Enter the text and a strong passphrase.",
            "Copy the Base64 result and share it. Send the passphrase through a different channel.",
            "To read it, choose Decrypt, paste the Base64 text, and enter the same passphrase.",
        ],
        tips: [
            "GCM detects tampering: if even one character of the ciphertext changes, decryption fails instead of returning garbage.",
            "A lost passphrase can't be recovered. Use a long one you can remember, or store it in a password manager.",
        ],
        faqs: [
            {
                q: "Can other AES tools decrypt this output?",
                a: "Only if they use the same format (salt, IV, AES-GCM and PBKDF2 settings). Use Filego to decrypt text that was encrypted here.",
            },
            {
                q: "Is my text or passphrase sent anywhere?",
                a: "No. Encryption uses your browser's Web Crypto API on your device.",
            },
        ],
    },

    "base64-encode-decode": {
        processing: "browser",
        intro: [
            "Base64 Encode / Decode converts text to Base64 and back, with full UTF-8 support, so Hindi, emoji and other non-English text work correctly. Base64 shows up in data URLs, email attachments, Basic auth headers and API payloads.",
        ],
        howToTitle: "How to encode or decode Base64",
        steps: [
            "Choose Encode or Decode.",
            "Paste your text.",
            "Copy the result.",
        ],
        tips: [
            "Base64 is an encoding, not encryption. Anyone can decode it, so use AES Encrypt for secrets.",
            "Encoded text is about 33% longer than the original.",
        ],
        faqs: [
            {
                q: "Is Base64 secure?",
                a: "No. It only changes the representation. It's meant for transporting data safely, not hiding it.",
            },
            {
                q: "Is my text uploaded?",
                a: "No. Encoding happens in your browser.",
            },
        ],
    },
}

const SEVEN_ZIP_NOTE =
    "7Z support uses the real 7-Zip engine compiled to WebAssembly, so it runs on your device without any upload."

export const archiveToolsContent: Record<string, ToolContent> = {
    "zip-extractor": {
        processing: "browser",
        intro: [
            "ZIP Extractor opens a .zip file in your browser and lets you download the files inside one by one, without installing anything. It's useful on a Chromebook, a work laptop where you can't install software, or a phone.",
        ],
        howToTitle: "How to extract a ZIP file online",
        steps: [
            "Upload or drag in the .zip file.",
            "See the list of files and folders inside.",
            "Download the ones you need.",
        ],
        tips: [
            "Password-protected ZIPs aren't supported.",
            "On Windows and macOS you can also double-click a ZIP to open it. This tool helps where that's not possible.",
        ],
        faqs: [
            {
                q: "Is the ZIP uploaded?",
                a: "No. It's opened in your browser and its contents stay on your device.",
            },
            {
                q: "Can I open RAR files?",
                a: "Not with this tool. ZIP, TAR and 7Z are supported.",
            },
        ],
    },

    "zip-creator": {
        processing: "browser",
        intro: [
            "ZIP Creator packs several files into one compressed .zip archive, so you can send a single attachment, upload a bundle, or keep related files together. Files are compressed with standard DEFLATE, so the ZIP opens on every computer and phone.",
        ],
        howToTitle: "How to create a ZIP file",
        steps: [
            "Click to add files, or drag them in.",
            "Remove anything you don't want.",
            "Create the ZIP and download it.",
        ],
        tips: [
            "Text, documents and spreadsheets shrink a lot. JPGs, MP4s and PDFs are already compressed and barely shrink.",
            "For the smallest archive, use ZIP to 7Z afterwards, though the recipient will then need 7-Zip or a similar app.",
        ],
        faqs: [
            {
                q: "Are my files uploaded?",
                a: "No. The ZIP is built in your browser.",
            },
            {
                q: "Can I password-protect the ZIP?",
                a: "Not yet. To protect a document, use PDF Password Protect, or AES Encrypt for text.",
            },
        ],
    },

    "tar-extractor": {
        processing: "browser",
        intro: [
            "TAR Extractor opens .tar archives, common on Linux, in software downloads and in server backups, and lets you download the files inside individually.",
        ],
        howToTitle: "How to extract a TAR file",
        steps: [
            "Upload the .tar file.",
            "Browse the files inside.",
            "Download the ones you need.",
        ],
        tips: [
            "Compressed .tar.gz or .tgz files need to be decompressed to .tar first.",
            "To get the contents as a ZIP instead, use TAR to ZIP.",
        ],
        faqs: [
            {
                q: "Does it support .tar.gz?",
                a: "This tool reads uncompressed .tar archives.",
            },
            {
                q: "Is my archive uploaded?",
                a: "No. It's read in your browser.",
            },
        ],
    },

    "7z-extractor": {
        processing: "browser",
        intro: [
            "7Z Extractor unpacks .7z archives in your browser using the real 7-Zip engine, so you don't need to install 7-Zip. Download files individually, or all of them as a single ZIP that opens anywhere.",
        ],
        howToTitle: "How to open a 7Z file",
        steps: [
            "Upload the .7z file.",
            "Wait while 7-Zip extracts it in your browser.",
            "Download individual files, or click Download all as ZIP.",
        ],
        tips: [
            "Password-protected 7Z archives aren't supported. If nothing is extracted, the archive is probably encrypted.",
            SEVEN_ZIP_NOTE,
        ],
        faqs: [
            {
                q: "How do I open a 7z file without installing software?",
                a: "Upload it here. Extraction happens in your browser, and you can save everything as a normal ZIP.",
            },
            {
                q: "Is my archive uploaded?",
                a: "No. It's extracted on your device.",
            },
        ],
    },

    "zip-to-tar": {
        processing: "browser",
        intro: [
            "ZIP to TAR repackages a ZIP archive as a TAR archive with the same folder structure. That's useful for Linux servers, Docker build contexts and tools that expect .tar.",
        ],
        howToTitle: "How to convert ZIP to TAR",
        steps: ["Upload the .zip file.", "Convert it.", "Download the .tar archive."],
        tips: [
            "TAR doesn't compress, so the .tar is usually larger than the ZIP.",
            SEVEN_ZIP_NOTE,
        ],
        faqs: [
            {
                q: "Is the folder structure kept?",
                a: "Yes. Files and folders are repackaged exactly as they were in the ZIP.",
            },
            { q: "Is my file uploaded?", a: "No. The conversion runs in your browser." },
        ],
    },

    "tar-to-zip": {
        processing: "browser",
        intro: [
            "TAR to ZIP converts a .tar archive into a ZIP that Windows and macOS open with a double-click. Use it when someone sends you a Linux-style archive.",
        ],
        howToTitle: "How to convert TAR to ZIP",
        steps: ["Upload the .tar file.", "Convert it.", "Download the .zip archive."],
        tips: ["The ZIP is compressed, so it's often smaller than the TAR.", SEVEN_ZIP_NOTE],
        faqs: [
            {
                q: "Why convert TAR to ZIP?",
                a: "ZIP opens natively on Windows, macOS, Android and iOS. TAR often needs extra software.",
            },
            { q: "Is my file uploaded?", a: "No. The conversion runs in your browser." },
        ],
    },

    "zip-to-7z": {
        processing: "browser",
        intro: [
            "ZIP to 7Z recompresses a ZIP archive using 7-Zip's LZMA compression, which usually produces a noticeably smaller file. That's useful for archiving or for squeezing under an upload limit.",
        ],
        howToTitle: "How to convert ZIP to 7Z",
        steps: ["Upload the .zip file.", "Convert it with 7-Zip compression.", "Download the .7z archive."],
        tips: [
            "Savings are biggest for text, code and documents. Photos and videos are already compressed.",
            "The recipient needs 7-Zip, The Unarchiver, or a tool like 7Z Extractor to open it.",
            SEVEN_ZIP_NOTE,
        ],
        faqs: [
            {
                q: "How much smaller will the 7Z be?",
                a: "It depends on the content. Text-heavy archives often shrink by 20–40% compared with ZIP, while media files barely change.",
            },
            { q: "Is my file uploaded?", a: "No. Compression runs in your browser." },
        ],
    },

    "7z-to-zip": {
        processing: "browser",
        intro: [
            "7Z to ZIP converts a .7z archive into a standard ZIP, so anyone can open it without installing 7-Zip, on Windows, macOS, Android or iPhone.",
        ],
        howToTitle: "How to convert 7Z to ZIP",
        steps: ["Upload the .7z file.", "Convert it.", "Download the .zip archive."],
        tips: ["Password-protected 7Z archives can't be converted.", SEVEN_ZIP_NOTE],
        faqs: [
            {
                q: "Will the ZIP be bigger?",
                a: "Usually a little, because ZIP compression is less efficient than 7Z.",
            },
            { q: "Is my file uploaded?", a: "No. The conversion runs in your browser." },
        ],
    },

    "tar-to-7z": {
        processing: "browser",
        intro: [
            "TAR to 7Z compresses an uncompressed .tar archive into a much smaller .7z file. Server backups and log bundles often shrink dramatically.",
        ],
        howToTitle: "How to convert TAR to 7Z",
        steps: ["Upload the .tar file.", "Convert it with 7-Zip compression.", "Download the .7z archive."],
        tips: ["Text-heavy TARs such as logs, SQL dumps and source code compress best.", SEVEN_ZIP_NOTE],
        faqs: [
            {
                q: "Why is the 7Z so much smaller than the TAR?",
                a: "TAR only bundles files without compressing them. 7Z bundles them and compresses them with LZMA.",
            },
            { q: "Is my file uploaded?", a: "No. Compression runs in your browser." },
        ],
    },

    "7z-to-tar": {
        processing: "browser",
        intro: [
            "7Z to TAR unpacks a .7z archive and repackages it as a .tar with the same structure, for Linux tools, servers and build pipelines that expect TAR.",
        ],
        howToTitle: "How to convert 7Z to TAR",
        steps: ["Upload the .7z file.", "Convert it.", "Download the .tar archive."],
        tips: ["The .tar is uncompressed, so expect it to be larger than the .7z.", SEVEN_ZIP_NOTE],
        faqs: [
            {
                q: "Does it keep folders?",
                a: "Yes. The directory structure inside the 7Z is preserved in the TAR.",
            },
            { q: "Is my file uploaded?", a: "No. The conversion runs in your browser." },
        ],
    },
}
