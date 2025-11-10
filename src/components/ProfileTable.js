import React from "react";

function ProfileTable({ profiles }) {
  if (!profiles.length) return <p>No profiles scraped yet.</p>;

  return (
    <table border="1" cellPadding="8" style={{ marginTop: 20, width: "100%" }}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Title</th>
          <th>Location</th>
          <th>Profile URL</th>
        </tr>
      </thead>
      <tbody>
        {profiles.map((p, i) => (
          <tr key={i}>
            <td>{p.name}</td>
            <td>{p.title}</td>
            <td>{p.location}</td>
            <td><a href={p.url} target="_blank" rel="noreferrer">{p.url}</a></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ProfileTable;
