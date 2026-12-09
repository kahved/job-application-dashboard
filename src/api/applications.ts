import type { Application } from "../types";

 function isApplication(data: unknown): data is Application {
            if (typeof data !== "object" || data === null) {
                return false;
            }

            return (
                "id" in data &&
                "company" in data &&
                "position" in data &&
                "status" in data &&
                "active" in data &&
                "applicationCount" in data &&
                typeof data.id === "number" &&
                typeof data.company === "string" &&
                typeof data.position === "string" &&
                (data.status === "Applied" ||
                    data.status === "Interview" ||
                    data.status === "Offer" ||
                    data.status === "Rejected") &&
                typeof data.active === "boolean" &&
                typeof data.applicationCount === "number" &&
                (!("notes" in data) || typeof data.notes === "string")
            );
        }
        
const storageKey = "job-dashboard:new-applications";

function readLocalApplications(): Application[] {
    try {
        const data: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
        return Array.isArray(data) ? data.filter(isApplication) : [];
    } catch {
        return [];
    }
}

export function saveNewApplication(application: Application): void {
    localStorage.setItem(
        storageKey,
        JSON.stringify([...readLocalApplications(), application]),
    );
}

export async function fetchApplications(): Promise<Application[]> {
    try {
        const response = await fetch("/applications.json");

        if (!response.ok) {
            throw new Error(`İstek başarısız! Kod: ${response.status}`);
        }

        const data: unknown = await response.json();

        if (!Array.isArray(data)) {
            throw new Error(`Cevap bir array değil`);
        }

       

        if (!data.every(isApplication)) {
            throw new Error(`Veriler belirtilen tipe uygun değil.`);
        }
        return [...data, ...readLocalApplications()];
    } catch (error) {
        console.error("Başvurular çekilirken hata oluştu:", error);

        throw error;
    }
}
