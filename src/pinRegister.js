
const encoder = new TextEncoder();
const decoder = new TextDecoder();

let activeKey = null;

async function deriveKey(pin, salt) {
    const keyMaterial = await crypto.subtle.importKey(
        "raw",
        encoder.encode(pin),
        "PBKDF2",
        false,
        ["deriveKey"]
    );

    return crypto.subtle.deriveKey(
        {
            name: "PBKDF2",
            salt,
            iterations: 310000,
            hash: "SHA-256"
        },
        keyMaterial,
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"]
    );
}

export async function createPin(pin) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(pin, salt);

    const encrypted = await crypto.subtle.encrypt(
        { name: "AES-GCM", iv },
        key,
        encoder.encode("cognition-pin-check")
    );

    localStorage.setItem("pinData", JSON.stringify({
        salt: Array.from(salt),
        iv: Array.from(iv),
        encrypted: Array.from(new Uint8Array(encrypted))
    }));

    activeKey = key;
}

export async function verifyPin(pin) {
    const saved = localStorage.getItem("pinData");

    if (!saved) return false;

    try {
        const data = JSON.parse(saved);
        const key = await deriveKey(pin, new Uint8Array(data.salt));

        const decrypted = await crypto.subtle.decrypt(
            { name: "AES-GCM", iv: new Uint8Array(data.iv) },
            key,
            new Uint8Array(data.encrypted)
        );

        const correct =
            decoder.decode(decrypted) === "cognition-pin-check";

        if (correct) {
            activeKey = key;
        }

        return correct;
    } catch {
        return false;
    }
}

export function hasPin() {
    return localStorage.getItem("pinData") !== null;
}

export async function saveEntries(entries) {
    if (!activeKey) {
        throw new Error("Please log in before saving entries.");
    }

    const iv = crypto.getRandomValues(new Uint8Array(12));

    const encrypted = await crypto.subtle.encrypt(
        { name: "AES-GCM", iv },
        activeKey,
        encoder.encode(JSON.stringify(entries))
    );

    localStorage.setItem("entries", JSON.stringify({
        iv: Array.from(iv),
        encrypted: Array.from(new Uint8Array(encrypted))
    }));
}

export async function getEntries() {
    if (!activeKey) {
        throw new Error("Please log in before viewing entries.");
    }

    const saved = localStorage.getItem("entries");

    if (!saved) return [];

    const data = JSON.parse(saved);

    // Migrate existing unencrypted entries.
    if (Array.isArray(data)) {
        await saveEntries(data);
        return data;
    }

    const decrypted = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: new Uint8Array(data.iv) },
        activeKey,
        new Uint8Array(data.encrypted)
    );

    return JSON.parse(decoder.decode(decrypted));
}

// Create an export containing encrypted entries.
export function createEncryptedExport() {
    if (!activeKey) {
        throw new Error("Please log in before exporting entries.");
    }

    const savedEntries = localStorage.getItem("entries");
    const savedPin = localStorage.getItem("pinData");

    if (!savedEntries || !savedPin) {
        throw new Error("No encrypted entries or PIN data found.");
    }

    const entriesData = JSON.parse(savedEntries);
    const pinData = JSON.parse(savedPin);

    if (Array.isArray(entriesData)) {
        throw new Error("Please reload your entries before exporting.");
    }

    const exportData = {
        application: "Cognition",
        version: 1,
        encryption: {
            algorithm: "AES-GCM",
            keyDerivation: "PBKDF2",
            hash: "SHA-256",
            iterations: 310000,
            salt: pinData.salt
        },
        entries: entriesData
    };

    return JSON.stringify(exportData, null, 2);
}
