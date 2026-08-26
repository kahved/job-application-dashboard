/* Bu yorum satırı, en üst satıra kolayca erişmek için yazılmıştır. */
import "./App.css";
import { useState } from "react";
import ApplicationCard from "./components/ApplicationCard";
import type { FormEvent } from "react";
export type ApplicationStatus = "Applied" | "Interview" | "Offer" | "Rejected";

export type Application = {
    id: number;
    company: string;
    position: string;
    status: ApplicationStatus;
    applicationCount: number;
    active: boolean;
};

function App() {
    const [selectedApplication, setSelectedApplication] =
        useState<Application | null>(null);

    function handleApplicationSelect(application: Application): void {
        setSelectedApplication(application);
    }
    const initialApplications: Application[] = [
        {
            id: 1,
            company: "Trendyol",
            position: "Junior Frontend Developer",
            status: "Applied",
            applicationCount: 1,
            active: true,
        },
        {
            id: 2,
            company: "Hepsiburada",
            position: "Frontend Developer",
            status: "Interview",
            applicationCount: 2,
            active: true,
        },
        {
            id: 3,
            company: "Getir",
            position: "Junior Software Developer",
            status: "Rejected",
            applicationCount: 3,
            active: false,
        },
    ];

    const [company, setCompany] = useState("");
    const [position, setPosition] = useState("");

    const [applications, setApplications] =
        useState<Application[]>(initialApplications);

    function handleToggleActive(id: number): void {
        setApplications((applications) =>
            applications.map((app) =>
                app.id === id ? { ...app, active: !app.active } : app,
            ),
        );
    }
    function handleSubmit(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault();
        console.log("New application: " + company + " - " + position);
    }

    return (
        <div>
            <h1>Job Application Dashboard</h1>
            <h2>
                {selectedApplication
                    ? "Seçilen başvuru: " + selectedApplication.company
                    : "Henüz başvuru seçilmedi"}
            </h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="company">Company: </label>
                <input
                    type="text"
                    id="company"
                    placeholder="Company"
                    value={company}
                    onChange={(event) => setCompany(event.target.value)}
                />
                <label htmlFor="position">Position: </label>
                <input
                    type="text"
                    id="position"
                    placeholder="position"
                    value={position}
                    onChange={(event) => setPosition(event.target.value)}
                />
                <button type="submit">Yeni başvuru ekle</button>
            </form>
            <hr />
            <div>
                {applications.length === 0 ? (
                    <p>Başvuru bulunmuyor</p>
                ) : (
                    applications.map((app) => {
                        return (
                            <ApplicationCard
                                key={app.id}
                                application={app}
                                onSelect={handleApplicationSelect}
                                onToggleActive={handleToggleActive}
                            />
                        );
                    })
                )}
            </div>
        </div>
    );
}
export default App;
