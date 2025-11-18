// SERVER COMPONENT (boleh async)
// SSG terjadi otomatis karena fetch menggunakan force-cache

import StudentList from "./StudentList";

export const fetchCache = "force-cache";

async function getData() {
  const res = await fetch("https://dummyjson.com/users", {
    cache: "force-cache",
  });
  const data = await res.json();
  return data.users;
}

export default async function SSGStudentsPage() {
  const students = await getData();

  return (
    <div style={{ padding: 24 }}>
      <h1>SSG Students</h1>
      <p><i>Halaman ini menggunakan SSG (Static Site Generation).</i></p>

      <StudentList data={students} />
    </div>
  );
}
