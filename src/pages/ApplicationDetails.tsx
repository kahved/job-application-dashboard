import { useParams, Link } from "react-router";
import { useState, useEffect } from "react";
import type { Application } from "../types";
import { fetchApplications } from "../api/applications";

function ApplicationDetails() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [applications, setApplications] = useState<Application[]>([]);

    useEffect(() => {
        async function loadApplications(): Promise<void> {
            try {
                const data = await fetchApplications();
                setApplications(data);
            } catch {
                setError(true);
            } finally {
                setLoading(false);
            }
        }

        loadApplications();
    }, []);

    const { id } = useParams();

    if (id === undefined) {
        return <p>Geçersiz başvuru ID</p>;
    }

    if (loading) {
        return <p>Başvuru yükleniyor...</p>;
    }

    if (error) {
        return <p>Başvurular yüklenemedi.</p>;
    }

    const convertedId = Number(id);

    const application = applications.find(
        (app) => app.id === convertedId
    );

    if (application === undefined) {
        return <p>Başvuru bulunamadı</p>;
    }

    return (
        <section>
            <h1>Başvuru Detayı</h1>

            <p>Şirket: {application.company}</p>
            <p>Pozisyon: {application.position}</p>
            <p>Durum: {application.status}</p>
            <Link to="/applications">Başvuru listesine dön</Link>
        </section>
    );
}

export default ApplicationDetails;