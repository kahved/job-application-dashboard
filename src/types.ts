export type ApplicationStatus = "Applied" | "Interview" | "Offer" | "Rejected";

export type Application = {
    id: number;
    company: string;
    position: string;
    status: ApplicationStatus;
    applicationCount: number;
    active: boolean;
    notes?: string;
};

export type ApplicationSummary = Pick<
    Application,
    "company" | "position" | "status"
>;

export type ApplicationUpdate = Partial<Omit<Application, "id">>



export type StatusFilter = ApplicationStatus | "All";
export type ReadonlyApplication = Readonly<Application>;
