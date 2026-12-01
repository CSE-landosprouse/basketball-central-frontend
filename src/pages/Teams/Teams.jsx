import { useEffect, useState } from "react";
import "./Teams.css";
import TeamCard from "../../components/team-card/TeamCard";
import TeamForm from "../../components/team-form/TeamForm";
import TeamModal from "../../components/team-modal/TeamModal";

const apiUrl = "https://basketball-central-backend.onrender.com/api/teams";

function Teams() {
    const [teams, setTeams] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedTeam, setSelectedTeam] = useState(null);
    const [teamToEdit, setTeamToEdit] = useState(null);
    const [actionMessage, setActionMessage] = useState("");
    const [actionIsError, setActionIsError] = useState(false);

    useEffect(() => {
        async function getTeams() {
            try {
                const response = await fetch(apiUrl);

                if (!response.ok) {
                    throw new Error("Could not load NBA teams.");
                }

                const data = await response.json();
                setTeams(data);
            } catch (error) {
                setError("Unable to load teams right now. Please try again soon.");
            } finally {
                setIsLoading(false);
            }
        }

        getTeams();
    }, []);

    async function addTeam(newTeamData) {
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newTeamData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to add this team.");
        }

        setTeams((currentTeams) => [...currentTeams, data.team]);
    }

    async function updateTeam(teamId, updatedTeamData) {
        const response = await fetch(`${apiUrl}/${teamId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedTeamData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to update this team.");
        }

        setTeams((currentTeams) =>
            currentTeams.map((team) =>
                team._id === teamId ? data.team : team
            )
        );

        setTeamToEdit(null);
        setActionMessage(`${data.team.name} was successfully updated.`);
        setActionIsError(false);
    }

    async function deleteTeam(team) {
        const shouldDelete = window.confirm(
            `Delete ${team.name} from the Full Court team list?`
        );

        if (!shouldDelete) {
            return;
        }

        try {
            const response = await fetch(`${apiUrl}/${team._id}`, {
                method: "DELETE"
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to delete this team.");
            }

            setTeams((currentTeams) =>
                currentTeams.filter((currentTeam) =>
                    currentTeam._id !== team._id
                )
            );

            setSelectedTeam(null);

            if (teamToEdit?._id === team._id) {
                setTeamToEdit(null);
            }

            setActionMessage(`${data.team.name} was successfully deleted.`);
            setActionIsError(false);
        } catch (error) {
            setActionMessage(error.message);
            setActionIsError(true);
        }
    }

    function beginEdit(team) {
        setSelectedTeam(null);
        setTeamToEdit(team);
        setActionMessage("");

        setTimeout(() => {
            const form = document.querySelector(".team-form-section");
            form?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 0);
    }

    const easternTeams = teams.filter(
        (team) => team.conference === "Eastern Conference"
    );

    const westernTeams = teams.filter(
        (team) => team.conference === "Western Conference"
    );

    return (
        <main>
            <section className="teams-banner">
                <p>NBA TEAMS</p>
                <h1>League Contenders</h1>
                <span>Explore exciting teams from both NBA conferences.</span>
            </section>

            {isLoading && (
                <p className="teams-message">Loading NBA teams...</p>
            )}

            {error && (
                <p className="teams-message teams-error">{error}</p>
            )}

            {actionMessage && (
                <p
                    className={`teams-message ${
                        actionIsError ? "teams-error" : "teams-success"
                    }`}
                >
                    {actionMessage}
                </p>
            )}

            {!isLoading && !error && (
                <>
                    <section className="teams-section">
                        <h2>Eastern Conference</h2>

                        <div className="teams-grid">
                            {easternTeams.map((team) => (
                                <TeamCard
                                    key={team._id}
                                    {...team}
                                    onSelect={() => setSelectedTeam(team)}
                                />
                            ))}
                        </div>
                    </section>

                    <section className="teams-section teams-section-alt">
                        <h2>Western Conference</h2>

                        <div className="teams-grid">
                            {westernTeams.map((team) => (
                                <TeamCard
                                    key={team._id}
                                    {...team}
                                    onSelect={() => setSelectedTeam(team)}
                                />
                            ))}
                        </div>
                    </section>

                    <TeamForm
                        onAddTeam={addTeam}
                        onUpdateTeam={updateTeam}
                        teamToEdit={teamToEdit}
                        onCancelEdit={() => setTeamToEdit(null)}
                    />
                </>
            )}

            <TeamModal
                team={selectedTeam}
                onClose={() => setSelectedTeam(null)}
                onEdit={beginEdit}
                onDelete={deleteTeam}
            />
        </main>
    );
}

export default Teams;