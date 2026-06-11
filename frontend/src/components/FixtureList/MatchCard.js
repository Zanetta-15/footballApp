import React from 'react';
import { teams } from '../../utils/sampleData';

const MatchCard = ({ fixture }) => {
  const getTeamName = (teamId) => {
    const team = teams.find(t => t.id === teamId);
    return team ? team.name : 'Unknown Team';
  };

  const statusLabels = {
    scheduled: 'Scheduled',
    completed: 'Completed'
  };

  return (
    <div className="card h-100">
      <div className={`card-header ${fixture.status === 'completed' ? 'bg-success' : 'bg-info'} text-white`}>
        <div className="d-flex justify-content-between align-items-center">
          <span>
            <i className="fas fa-calendar me-2"></i>
            {fixture.date} at {fixture.time}
          </span>
          <span className="badge bg-light text-dark">
            {statusLabels[fixture.status]}
          </span>
        </div>
      </div>
      <div className="card-body text-center">
        <div className="row align-items-center">
          <div className="col-5 text-end">
            <h5 className="fixture-team">{getTeamName(fixture.homeTeamId)}</h5>
          </div>
          <div className="col-2">
            {fixture.status === 'completed' ? (
              <h4 className="mb-0 text-primary">{fixture.score}</h4>
            ) : (
              <span className="text-muted fw-bold">VS</span>
            )}
          </div>
          <div className="col-5 text-start">
            <h5 className="fixture-team">{getTeamName(fixture.awayTeamId)}</h5>
          </div>
        </div>
        <div className="mt-3">
          <small className="text-muted">
            <i className="fas fa-map-marker-alt me-1"></i> {fixture.venue}
          </small>
        </div>
      </div>
      {fixture.status === 'scheduled' && (
        <div className="card-footer text-center">
          <button className="btn btn-outline-primary btn-sm">
            <i className="fas fa-bell me-1"></i> Set Reminder
          </button>
        </div>
      )}
    </div>
  );
};

export default MatchCard;