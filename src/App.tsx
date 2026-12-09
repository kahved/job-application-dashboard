/* Bu yorum satırı, en üst satıra kolayca erişmek için yazılmıştır. */
import "./App.css";
import { useState, useEffect } from "react";
import ApplicationCard from "./components/ApplicationCard";
import type { FormEvent } from "react";
import type { Application, StatusFilter, ApplicationUpdate } from "./types";
import { fetchApplications, saveNewApplication } from "./api/applications";

function App() {
    const [selectedApplication, setSelectedApplication] =
        useState<Application | null>(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);
    const [saveError, setSaveError] = useState(false);

    useEffect(() => {
        async function loadApplications(): Promise<void> {
            try {
                setApplications(await fetchApplications());
            } catch {
                setLoadError(true);
            } finally {
                setLoading(false);
            }
        }

        loadApplications();
    }, []);

    const [company, setCompany] = useState("");
    const [position, setPosition] = useState("");

    const [applications, setApplications] = useState<Application[]>([]);
    const [selectedStatus, setSelectedStatus] = useState<StatusFilter>("All");
    const filteredApplications =
        selectedStatus === "All"
            ? applications
            : applications.filter((app) => app.status === selectedStatus);
    const totalApplications = applications.length;
    const activeApplications = applications.filter((app) => app.active).length;
    const interviewApplications = applications.filter(
        (app) => app.status === "Interview",
    ).length;

    function handleApplicationSelect(application: Application): void {
        setSelectedApplication(application);
    }
    function handleToggleActive(id: number): void {
        setApplications((applications) =>
            applications.map((app) =>
                app.id === id ? { ...app, active: !app.active } : app,
            ),
        );
    }
    function handleSubmit(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault();
        if (loading || loadError) return;
        const trimmedCompany = company.trim();
        const trimmedPosition = position.trim();
        if (trimmedCompany !== "" && trimmedPosition !== "") {
            const newApplication: Application = {
                id: Date.now(),
                company: trimmedCompany,
                position: trimmedPosition,
                status: "Applied",
                applicationCount: 1,
                active: true,
            };

            try {
                saveNewApplication(newApplication);
                setSaveError(false);
            } catch {
                setSaveError(true);
                return;
            }

            setApplications((applications) => [
                ...applications,
                newApplication,
            ]);
            setCompany("");
            setPosition("");
        }
    }

    function updateApplications(id: number, changes: ApplicationUpdate): void {
        setApplications((applications) =>
            applications.map((app) =>
                app.id === id ? { ...app, ...changes } : app,
            ),
        );
    }
    updateApplications;
    return (
        <div>
            <h1>Job Application Dashboard</h1>
            {selectedApplication ? (
                <section>
                    <h2>Seçilen Başvuru</h2>
                    <p>Şirket: {selectedApplication.company}</p>
                    <p>Pozisyon: {selectedApplication.position}</p>
                    <p>Durum: {selectedApplication.status}</p>
                </section>
            ) : (
                <p>Henüz başvuru seçilmedi</p>
            )}
            <form onSubmit={handleSubmit}>
                <fieldset disabled={loading || loadError}>
                    <legend>Yeni başvuru ekle</legend>

                    <label htmlFor="company">Company: </label>
                    <input
                        type="text"
                        id="company"
                        placeholder="Company"
                        value={company}
                        onChange={(event) => setCompany(event.target.value)}
                    />
                    <br />
                    <label htmlFor="position">Position: </label>
                    <input
                        type="text"
                        id="position"
                        placeholder="Position"
                        value={position}
                        onChange={(event) => setPosition(event.target.value)}
                    />
                    <br />
                    <button type="submit">Yeni başvuru ekle</button>
                </fieldset>
            </form>
            {loadError && <p role="alert">Başvurular yüklenemedi.</p>}
            {saveError && <p role="alert">Başvuru tarayıcıya kaydedilemedi.</p>}
            <hr />
            {applications.length > 0 ? (
                <section>
                    <p>
                        Toplam başvuru: {totalApplications} | Aktif başvuru:{" "}
                        {activeApplications} | Mülakat aşamasında:{" "}
                        {interviewApplications}
                    </p>
                </section>
            ) : (
                "Hiç başvuru yok"
            )}
            <select
                name="application-filter"
                id="application-filter"
                value={selectedStatus}
                onChange={(event) => {
                    const value = event.target.value;

                    if (
                        value === "All" ||
                        value === "Applied" ||
                        value === "Interview" ||
                        value === "Offer" ||
                        value === "Rejected"
                    ) {
                        setSelectedStatus(value);
                    }
                }}
            >
                <option value="All">All</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
            </select>
            <hr />
            <div>
                {filteredApplications.length === 0 ? (
                    <p>Başvuru bulunmuyor</p>
                ) : (
                    filteredApplications.map((app) => {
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
