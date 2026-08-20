/* Bu yorum satırı, en üst satıra kolayca erişmek için yazılmıştır. */
import "./App.css";
type ApplicationStatus = "Applied" | "Interview" | "Offer" | "Rejected";

type Application = {
    id: number;
    company: string;
    position: string;
    status: ApplicationStatus;
    applicationCount: number;
    active: boolean;
};

function getStatusMessage(value: ApplicationStatus): string {
    switch (value) {
        case "Applied":
            return "Başvuru gönderildi";

        case "Interview":
            return "Mülakat aşamasında";

        case "Offer":
            return "Teklif alındı";

        case "Rejected":
            return "Başvuru Reddedildi";
    }
}

function handleApplicationSelect(application: Application): void {
    console.log("Selected application: " + application.company);
}

function App() {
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
            <div>
                {applications.length === 0 ? (
                    <p>Başvuru bulunmuyor</p>
                ) : (
                    applications.map((app) => {
                        return (
                            <article key={app.id}>
                                <p>Başvuru</p>
                                <p>
                                    Şirket: {app.company}
                                    <button
                                        onClick={() =>
                                            handleApplicationSelect(app)
                                        }
                                    >
                                        Detay seç
                                    </button>
                                </p>
                                <p>Mevki: {app.position}</p>
                                <p>Durum: {app.status}</p>
                                <p>
                                    Durum açıklaması:{" "}
                                    {getStatusMessage(app.status)}
                                </p>
                                <p>Başvuru Sayısı: {app.applicationCount}</p>
                                <p>Active: {app.active ? "true" : "false"}</p>
                            </article>
                        );
                    })
                )}
            </div>
        </div>
    );
    
}
export default App;
