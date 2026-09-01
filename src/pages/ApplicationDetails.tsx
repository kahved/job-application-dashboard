import { useParams } from "react-router";
const applications = [
    {
        id: 101,
        company: "Turkcell",
        position: "Junior Frontend Developer",
        status: "Applied",
        applicationCount: 1,
        active: true,
    },
    {
        id: 102,
        company: "Migros One",
        position: "Frontend Developer",
        status: "Interview",
        applicationCount: 2,
        active: true,
    },
];
function ApplicationDetails() {
    const { id } = useParams();
    if (id === undefined) {
        return <p>Geçersiz başvuru ID</p>;
    }
    const convertedId = Number(id);
    const application = applications.find((app) => app.id === convertedId);

    if (application === undefined) {
        return <p>Geçersiz başvuru ID</p>;
    }

    return (
        <section>
            <h1>Başvuru Detayı</h1>

            <p>Şirket: {application.company}</p>
            <p>Pozisyon: {application.position}</p>
            <p>Durum: {application.status}</p>
        </section>
    );
}

export default ApplicationDetails;
