/* Bu yorum satırı, en üst satıra kolayca erişmek için yazılmıştır. */
type Application = {
    company: string;
    position: string;
    status: string;
    applicationCount: number;
    active: boolean;
};

function App() {
    const jobs: Application = {
        company: "Trendyol",
        position: "Junior Frontend Developer",
        status: "Applied",
        applicationCount: 1,
        active: true,
    };
    return (
        <div>
            <h1>Job Application Dashboard</h1>
            <div>
                <p>Company: {jobs.company} </p>
                <p> Position: {jobs.position}</p>
                <p> Status: {jobs.status}</p>
                <p> Application count: {jobs.applicationCount}</p>
                <p>Active: {jobs.active ? "true" : "false"}</p>
            </div>
        </div>
    );
}
export default App;
