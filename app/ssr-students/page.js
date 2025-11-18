import StudentList from "./StudentList";

// SSR CONFIG — perbaikan dari error
export const fetchCache = "force-no-store";

async function getData() {
  const res = await fetch("https://dummyjson.com/users", {
    cache: "no-store", // ini tetap boleh
  });

  const data = await res.json();
  return data.users;
}

export default async function SSRStudentsPage() {
  const students = await getData();

  return (
    <div style={{ padding: 24 }}>
      <h1>SSR Students</h1>
      <p><i>Halaman ini menggunakan SSR (Server-Side Rendering).</i></p>

      <StudentList data={students} />
    </div>
  );
}
