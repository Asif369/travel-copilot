import "./TravelDocumentStudio.css";
import { useState } from "react";

import sampleTrip from "../data/sampleTrip";

import PageLayout from "../components/layout/PageLayout";
import PageToolbar from "../components/layout/PageToolbar";

export default function TravelDocumentStudio() {
  const [trip, setTrip] = useState(sampleTrip);

  return (
    <PageLayout title="Travel Document Studio">
      <PageToolbar
        title="Travel Document Studio"
        subtitle="Create premium travel documents."
        current="documents"
      />

      <div className="studio">
        <div className="settings">
          <h2>Document Settings</h2>

          <label>Customer</label>

          <input
            value={trip.customer}
            onChange={(e) =>
              setTrip({
                ...trip,
                customer: e.target.value,
              })
            }
          />

          <label>Destination</label>

          <input
            value={trip.destination}
            onChange={(e) =>
              setTrip({
                ...trip,
                destination: e.target.value,
              })
            }
          />

          <label>Days</label>

          <input
            type="number"
            value={trip.days}
            onChange={(e) =>
              setTrip({
                ...trip,
                days: Number(e.target.value),
              })
            }
          />

          <label>Nights</label>

          <input
            type="number"
            value={trip.nights}
            onChange={(e) =>
              setTrip({
                ...trip,
                nights: Number(e.target.value),
              })
            }
          />

          <label>Language</label>

          <select
            value={trip.language}
            onChange={(e) =>
              setTrip({
                ...trip,
                language: e.target.value,
              })
            }
          >
            <option>English</option>
            <option>Italiano</option>
          </select>

          <button
            onClick={() => {
              console.log(trip);
              alert("Document data prepared successfully.");
            }}
          >
            Generate Document
          </button>
        </div>

        <div className="preview">
          <div className="paper">
            <div className="hero">
              <div className="overlay">
                <h1>{trip.destination.toUpperCase()}</h1>

                <h2>{trip.subtitle}</h2>

                <p>
                  {trip.days} Days • {trip.nights} Nights
                </p>
              </div>
            </div>

            <div className="cover">
              <h3>Prepared Exclusively For</h3>

              <h2>{trip.customer}</h2>

              <div className="divider"></div>

              <div className="summary">
                <div>
                  <span>📍</span>

                  <p>{trip.destination}</p>
                </div>

                <div>
                  <span>🗓</span>

                  <p>
                    {trip.days} Days • {trip.nights} Nights
                  </p>
                </div>

                <div>
                  <span>🌍</span>

                  <p>{trip.language}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}