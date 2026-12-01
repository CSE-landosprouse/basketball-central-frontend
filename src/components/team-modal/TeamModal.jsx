import "./TeamModal.css";

function TeamModal({ team, onClose, onEdit, onDelete }) {
    if (!team) {
        return null;
    }

    return (
        <div className="team-modal-overlay" onClick={onClose}>
            <section
                className="team-modal"
                role="dialog"
                aria-modal="true"
                aria-label={`${team.name} details`}
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    className="team-modal-close"
                    type="button"
                    onClick={onClose}
                    aria-label="Close team details"
                >
                    ×
                </button>

                <img src={team.logo} alt={`${team.name} logo`} />

                <p className="team-modal-eyebrow">{team.conference}</p>
                <h2>{team.name}</h2>
                <p className="team-modal-city">{team.city}</p>

                <div className="team-modal-details">
                    <p>
                        <strong>Home Arena</strong>
                        {team.arena}
                    </p>
                    <p>
                        <strong>Championships</strong>
                        {team.championships}
                    </p>
                </div>

                <div className="team-modal-actions">
                    <button
                        className="team-modal-edit"
                        type="button"
                        onClick={() => onEdit(team)}
                    >
                        Edit Team
                    </button>

                    <button
                        className="team-modal-delete"
                        type="button"
                        onClick={() => onDelete(team)}
                    >
                        Delete Team
                    </button>
                </div>
            </section>
        </div>
    );
}

export default TeamModal;