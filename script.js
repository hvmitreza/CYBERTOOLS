function checkPassword() {

    const password = document.getElementById("passwordInput").value;

    const result = document.getElementById("passwordResult");

    let score = 0;

    if (password.length >= 8) {
        score++;
    }

    if (/[A-Z]/.test(password)) {
        score++;
    }

    if (/[a-z]/.test(password)) {
        score++;
    }

    if (/[0-9]/.test(password)) {
        score++;
    }

    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    }

    if (password.length === 0) {
        result.textContent = "Please enter a password.";
    } 
    else if (score <= 2) {
        result.textContent = "Weak Password";
    } 
    else if (score <= 4) {
        result.textContent = "Medium Password";
    } 
    else {
        result.textContent = "Strong Password";
    }
}

function showLesson(topic) {
    const content = document.getElementById("lessonContent");

    const lessons = {
        password: "<h2>Password Strength Checker</h2><p>Check the strength of a password.</p><h3>How to use:</h3><p>1. Enter a password.</p><p>2. Click Check Password.</p><p>3. Review the result.</p><p><strong>Security Tip:</strong> Use long, unique passwords.</p>",

        base64: "<h2>Base64 Encoder / Decoder</h2><p>Base64 converts text into another representation.</p><h3>How to encode:</h3><p>1. Enter your text.</p><p>2. Click Encode.</p><h3>How to decode:</h3><p>1. Enter Base64 text.</p><p>2. Click Decode.</p><p><strong>Security Tip:</strong> Base64 is not encryption.</p>",

        json: "<h2>JSON Formatter</h2><p>JSON is a format for storing and exchanging data.</p><h3>How to use:</h3><p>1. Paste your JSON data.</p><p>2. Click Format JSON.</p><p>3. Review the formatted result.</p><p>This tool checks JSON syntax and formats the data.</p>",

        hash: "<h2>Hash Generator</h2><p>Generate a SHA-256 hash from text.</p><h3>How to use:</h3><p>1. Enter your text.</p><p>2. Click Generate SHA-256.</p><p>3. Copy the generated hash.</p><p><strong>Security Tip:</strong> Hashing is not encryption.</p>",

        ip: "<h2>IP Lookup</h2><p>Find approximate geographical information about an IP address.</p><h3>How to use:</h3><p>1. Enter an IP address.</p><p>2. Click Lookup IP.</p><p>3. Review the country, city and region.</p><p><strong>Note:</strong> IP location is approximate.</p>",

        dns: "<h2>DNS Lookup</h2><p>Explore public DNS records of a domain.</p><h3>How to use:</h3><p>1. Enter a domain such as google.com.</p><p>2. Click Lookup DNS.</p><p>3. Review the available records.</p><h3>Common DNS records:</h3><p>A: IPv4 address</p><p>AAAA: IPv6 address</p><p>MX: Mail servers</p><p>NS: Name servers</p><p>TXT: Text records</p>"
    };

    content.innerHTML = lessons[topic] || "Lesson not found.";

    content.scrollIntoView({ behavior: "smooth" });
}
function encodeBase64() {
    const input = document.getElementById("base64Input").value;

    try {
        const encoded = btoa(unescape(encodeURIComponent(input)));
        document.getElementById("base64Result").textContent = encoded;
    } catch (error) {
        document.getElementById("base64Result").textContent = "Encoding failed!";
    }
}

function decodeBase64() {
    const input = document.getElementById("base64Input").value;

    try {
        const decoded = decodeURIComponent(escape(atob(input)));
        document.getElementById("base64Result").textContent = decoded;
    } catch (error) {
        document.getElementById("base64Result").textContent = "Invalid Base64 input!";
    }
}
function formatJSON() {
    const input = document.getElementById("jsonInput").value;
    const result = document.getElementById("jsonResult");

    try {
        const parsed = JSON.parse(input);
        result.textContent = JSON.stringify(parsed, null, 4);
        result.style.color = "#39FF88";
    } catch (error) {
        result.textContent = "Invalid JSON! Please check your input.";
        result.style.color = "#ff5555";
    }
}
async function generateHash() {
    const input = document.getElementById("hashInput").value;
    const result = document.getElementById("hashResult");

    try {
        const data = new TextEncoder().encode(input);
        const hashBuffer = await crypto.subtle.digest("SHA-256", data);

        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");

        result.textContent = hashHex;
    } catch (error) {
        result.textContent = "Hash generation failed. Use localhost or HTTPS.";
    }
}
async function getIPInfo() {
    const result = document.getElementById("ipResult");

    result.textContent = "Loading...";

    try {
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();

        result.textContent =
            "IP Address: " + data.ip + "\n" +
            "City: " + data.city + "\n" +
            "Region: " + data.region + "\n" +
            "Country: " + data.country_name + "\n" +
            "ISP: " + data.org;

    } catch (error) {
        result.textContent = "Unable to retrieve IP information.";
    }
}
async function lookupIP() {
    const ip = document.getElementById("ipInput").value.trim();
    const result = document.getElementById("ipResult");

    if (!ip) {
        result.textContent = "Please enter an IP address.";
        return;
    }

    result.textContent = "Searching...";

    try {
        const url = "https://ipapi.co/" + encodeURIComponent(ip) + "/json/";
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok || data.error) {
            throw new Error("Invalid IP or API error");
        }

        result.textContent =
            "IP Address: " + data.ip + "\n" +
            "Country: " + data.country_name + "\n" +
            "Country Code: " + data.country_code + "\n" +
            "City: " + data.city + "\n" +
            "Region: " + data.region;

    } catch (error) {
        result.textContent = "Lookup failed. Check the IP address or try again.";
    }
}
async function lookupDNS() {
    const domain = document.getElementById("dnsInput").value.trim();
    const result = document.getElementById("dnsResult");

    if (!domain) {
        result.textContent = "Please enter a domain name.";
        return;
    }

    result.textContent = "Searching DNS records...";

    try {
        const types = ["A", "AAAA", "MX", "NS", "TXT"];
        let output = "";

        for (const type of types) {
            const url = "https://cloudflare-dns.com/dns-query?name=" +
                encodeURIComponent(domain) + "&type=" + type;

            const response = await fetch(url, {
                headers: {
                    "Accept": "application/dns-json"
                }
            });

            if (!response.ok) {
                throw new Error("HTTP " + response.status);
            }

            const data = await response.json();

            output += "\n" + type + " Records:\n";

            if (data.Answer && data.Answer.length > 0) {
                data.Answer.forEach(record => {
                    output += record.data + "\n";
                });
            } else {
                output += "No records found.\n";
            }
        }

        result.textContent = output;

    } catch (error) {
        result.textContent = "DNS Lookup Error: " + error.message;
    }
}