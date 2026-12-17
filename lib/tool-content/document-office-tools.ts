import type { ToolContent } from "./types"

export const documentOfficeToolsContent: Record<string, ToolContent> = {
    "excel-to-csv": {
        processing: "browser",
        intro: [
            "Excel to CSV saves one sheet of an .xlsx workbook as a CSV (comma-separated values) file. CSV is the format most imports expect: Tally and accounting software, Shopify and other store catalogues, CRMs, mailing tools and databases.",
            "You can preview the CSV, then copy it or download it.",
        ],
        howToTitle: "How to convert Excel to CSV",
        steps: [
            "Upload your .xlsx file.",
            "Choose the sheet to export. A CSV holds only one sheet.",
            "Check the CSV preview, then click Download CSV, or Copy to paste it somewhere.",
        ],
        tips: [
            "CSV stores values only. Formulas, formatting, colours and merged cells are dropped, and each cell keeps the value Excel shows.",
            "If another app shows garbled ₹ symbols or Hindi text, import the CSV as UTF-8 instead of opening it by double-clicking.",
            "For several sheets, export each one separately.",
        ],
        faqs: [
            {
                q: "Can I convert every sheet at once?",
                a: "CSV can only hold one table, so you pick one sheet per export.",
            },
            {
                q: "Are formulas kept?",
                a: "No. CSV stores the calculated value of each cell, not the formula.",
            },
            {
                q: "Is my file uploaded?",
                a: "No. The workbook is read in your browser.",
            },
        ],
    },

    "csv-to-excel": {
        processing: "browser",
        intro: [
            "CSV to Excel turns a .csv file into a proper .xlsx workbook with a bold header row. That's useful when an export from a bank, website or app opens badly in Excel, or when you want to share a file people can sort and filter straight away.",
        ],
        howToTitle: "How to convert CSV to Excel",
        steps: [
            "Upload or drag in your .csv file.",
            "Filego reads the rows and builds a workbook with one sheet.",
            "Download the .xlsx file.",
        ],
        tips: [
            "The first row is treated as the header and made bold.",
            "Long numbers such as account or phone numbers are kept as you see them in the CSV, so they don't get turned into 1.23E+11 the way they can when you open a CSV directly in Excel.",
        ],
        faqs: [
            {
                q: "Why not just open the CSV in Excel?",
                a: "Double-clicking a CSV lets Excel guess the data types, which can break leading zeros, long numbers and non-English text. Converting first gives a cleaner file.",
            },
            {
                q: "Is my file uploaded?",
                a: "No. Conversion happens in your browser.",
            },
        ],
    },

    "json-formatter": {
        processing: "browser",
        intro: [
            "JSON Formatter pretty-prints JSON with 2-space, 4-space or tab indentation, or minifies it to a single line. It also validates as you type: if the JSON is broken, you see the parser's error message instead of a result.",
            "It's handy for reading API responses, config files and log entries, or for checking a payload before you send it.",
        ],
        howToTitle: "How to format JSON",
        steps: [
            "Paste JSON into the Input box.",
            "Choose Pretty print or Minify, and the indentation.",
            "If there's an error, fix the spot the message points to. Otherwise copy the result.",
        ],
        tips: [
            "Common errors are trailing commas, single quotes instead of double quotes, and unquoted keys. All three are valid JavaScript but invalid JSON.",
            "Your JSON never leaves the page, so it's safe to paste responses that contain tokens or personal data.",
        ],
        faqs: [
            {
                q: "Does it validate JSON?",
                a: "Yes. If the input can't be parsed, the error message from the parser is shown instead of output.",
            },
            {
                q: "Is my JSON sent to a server?",
                a: "No. Parsing and formatting happen in your browser.",
            },
        ],
    },

    "json-to-csv": {
        processing: "browser",
        intro: [
            "JSON to CSV converts a JSON array of objects into CSV rows you can open in Excel or Google Sheets. Each object becomes a row, and each key becomes a column.",
            "Nested objects are flattened into dotted column names (for example address.city), and arrays are joined into one cell separated by semicolons.",
        ],
        howToTitle: "How to convert JSON to CSV",
        steps: [
            "Paste a JSON array of objects, for example [{\"name\": \"Asha\", \"city\": \"Pune\"}, …].",
            "The CSV output appears alongside straight away.",
            "Copy it, or paste it into a .csv file.",
        ],
        tips: [
            "Objects with different keys are fine: every key found becomes a column, and missing values are left blank.",
            "If your data is wrapped, as in {\"data\": [ … ]}, paste only the array inside.",
        ],
        faqs: [
            {
                q: "How are nested objects handled?",
                a: "They're flattened with dots, so {\"user\": {\"id\": 1}} becomes a column named user.id.",
            },
            {
                q: "Is my data uploaded?",
                a: "No. The conversion runs in your browser.",
            },
        ],
    },

    "xml-formatter": {
        processing: "browser",
        intro: [
            "XML Formatter indents XML so you can read it: SOAP responses, sitemaps, RSS feeds, e-invoice and GST XML files, Android layouts and config files. It also checks that the XML is well-formed and shows an error if it isn't.",
        ],
        howToTitle: "How to format XML",
        steps: [
            "Paste XML into the Input box.",
            "The formatted result appears, or an error if a tag isn't closed or nested properly.",
            "Copy the result.",
        ],
        tips: [
            "Well-formed isn't the same as valid against a schema (XSD). This tool checks the structure, not your schema rules.",
            "A single unescaped & in text is the most common reason XML fails to parse. Write it as &amp;.",
        ],
        faqs: [
            {
                q: "Does it validate XML?",
                a: "It checks that the XML is well-formed (tags are matched and properly nested). It doesn't validate against an XSD schema.",
            },
            {
                q: "Is my XML uploaded?",
                a: "No. It's parsed by your browser's built-in XML parser.",
            },
        ],
    },

    "xml-to-json": {
        processing: "browser",
        intro: [
            "XML to JSON converts XML data into JSON, which is easier to work with in JavaScript, Python and most modern APIs.",
            "Attributes become keys starting with @, element text sits under #text when an element also has attributes, and repeated elements become arrays.",
        ],
        howToTitle: "How to convert XML to JSON",
        steps: [
            "Paste your XML.",
            "The JSON output appears straight away, or a parse error if the XML is malformed.",
            "Copy the JSON.",
        ],
        tips: [
            "A single child element becomes an object and several children with the same name become an array. If your code expects arrays every time, normalise the result.",
            "All values come out as strings, because XML has no number or boolean types.",
        ],
        faqs: [
            {
                q: "How are XML attributes converted?",
                a: "Each attribute becomes a key prefixed with @, so <item id=\"5\"> becomes {\"@id\": \"5\"}.",
            },
            {
                q: "Is my XML uploaded?",
                a: "No. Conversion happens in your browser.",
            },
        ],
    },

    "markdown-to-html": {
        processing: "browser",
        intro: [
            "Markdown to HTML converts Markdown, the plain-text formatting used in README files, notes apps and many CMSs, into HTML, with a live preview beside the editor.",
            "It supports GitHub-flavoured Markdown, including tables, task lists and fenced code blocks, and treats single line breaks as <br>.",
        ],
        howToTitle: "How to convert Markdown to HTML",
        steps: [
            "Write or paste Markdown in the editor.",
            "Check the rendered Preview.",
            "Switch to HTML source and click Copy HTML.",
        ],
        tips: [
            "The preview is sanitised, so scripts in pasted Markdown don't run. The copied HTML is the raw conversion, so review it if the Markdown came from someone else.",
            "Use it to turn a README into a blog post, or notes into an email.",
        ],
        faqs: [
            {
                q: "Does it support tables?",
                a: "Yes. GitHub-flavoured Markdown tables, task lists and strikethrough are supported.",
            },
            {
                q: "Is my text sent anywhere?",
                a: "No. The conversion runs in your browser.",
            },
        ],
    },

    "html-to-markdown": {
        processing: "browser",
        intro: [
            "HTML to Markdown converts HTML into clean, readable Markdown. Use it to move content from a web page or CMS into a README, a notes app such as Obsidian or Notion, or a static site generator.",
        ],
        howToTitle: "How to convert HTML to Markdown",
        steps: [
            "Paste your HTML.",
            "The Markdown output appears straight away.",
            "Copy it.",
        ],
        tips: [
            "Headings, links, lists, bold, italics, images and code blocks convert cleanly. Layout elements like divs and inline styles are dropped.",
            "To convert a whole web page from its URL, use Website to Markdown.",
        ],
        faqs: [
            {
                q: "Can I convert a web page directly from its URL?",
                a: "Yes, with Website to Markdown, which fetches the page for you. This tool converts HTML you paste in.",
            },
            {
                q: "Is my HTML uploaded?",
                a: "No. Conversion happens in your browser.",
            },
        ],
    },

    "text-compare-tool": {
        processing: "browser",
        intro: [
            "Text Compare shows what changed between two versions of a text, with additions and removals highlighted. Use it to check contract revisions, spot edits in an essay, compare config files, or confirm that two lists match.",
            "Switch between word diff, which is best for prose, and line diff, which is best for code, lists and data.",
        ],
        howToTitle: "How to compare two texts",
        steps: [
            "Paste the original text on the left.",
            "Paste the changed text on the right.",
            "Read the highlighted Difference below, and switch between Word diff and Line diff as needed.",
        ],
        tips: [
            "Extra spaces and line breaks count as changes in line mode. Use word mode if you only care about wording.",
            "Both texts stay in your browser, so it's safe for contracts and private drafts.",
        ],
        faqs: [
            {
                q: "What's the difference between word diff and line diff?",
                a: "Word diff highlights individual words that changed. Line diff marks whole lines as added or removed, which is clearer for code and lists.",
            },
            {
                q: "Is my text uploaded?",
                a: "No. The comparison runs in your browser.",
            },
        ],
    },

    "word-counter": {
        processing: "browser",
        intro: [
            "Word Counter counts words, characters (with and without spaces), sentences and paragraphs as you type. It also estimates reading time (at 200 words a minute) and speaking time (at 130 words a minute), and lists your most frequent words.",
            "It's built for essays with word limits, SOPs, assignments, social posts with character limits, and speeches.",
        ],
        howToTitle: "How to count words",
        steps: [
            "Paste or type your text.",
            "The counts update live.",
            "Check the most frequent words list to spot repetition.",
        ],
        tips: [
            "Twitter/X counts characters with spaces. Many forms count characters without them, so check which one your limit means.",
            "For a 2-minute speech, aim for about 260 words.",
        ],
        faqs: [
            {
                q: "How is reading time calculated?",
                a: "Word count divided by 200 words per minute, rounded up. Speaking time uses 130 words per minute.",
            },
            {
                q: "Is my text saved or uploaded?",
                a: "No. Everything is counted in your browser and nothing is stored.",
            },
        ],
    },
}
