/* Bu yorum satırı, en üst satıra kolayca erişmek için yazılmıştır. */
import "./App.css";
import { useState } from "react";
import ApplicationCard from "./components/ApplicationCard";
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
    const applications: Application[] = [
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

    return (
        <div>
            <h1>Job Application Dashboard</h1>
            <h2>
                {selectedApplication
                    ? "Seçilen başvuru: " + selectedApplication.company
                    : "Henüz başvuru seçilmedi"}
            </h2>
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
                            />
                        );
                    })
                )}
            </div>
        </div>
    );
}
export default App;
