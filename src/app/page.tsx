import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function addTodo(formData: FormData) {
  "use server";
  const title = formData.get("title") as string;
  if (title?.trim()) {
    await pool.query("INSERT INTO todos (title) VALUES ($1)", [title.trim()]);
  }
  const { revalidatePath } = await import("next/cache");
  revalidatePath("/");
}

async function toggleTodo(formData: FormData) {
  "use server";
  const id = formData.get("id") as string;
  await pool.query("UPDATE todos SET completed = NOT completed WHERE id = $1", [id]);
  const { revalidatePath } = await import("next/cache");
  revalidatePath("/");
}

async function deleteTodo(formData: FormData) {
  "use server";
  const id = formData.get("id") as string;
  await pool.query("DELETE FROM todos WHERE id = $1", [id]);
  const { revalidatePath } = await import("next/cache");
  revalidatePath("/");
}

export default async function Home() {
  const { rows: todos } = await pool.query(
    "SELECT * FROM todos ORDER BY created_at DESC"
  );

  return (
    <div>
      <h1 style={{ borderBottom: "2px solid #333", paddingBottom: 8 }}>
        ToDo App <span style={{ fontSize: 14, color: "#888" }}>— Next.js + TypeScript</span>
      </h1>

      <form action={addTodo} style={{ display: "flex", gap: 8, margin: "20px 0" }}>
        <input
          name="title"
          placeholder="新しいタスクを入力..."
          required
          style={{ flex: 1, padding: "8px 12px", fontSize: 16, border: "1px solid #ddd", borderRadius: 4 }}
        />
        <button
          type="submit"
          style={{ padding: "8px 20px", fontSize: 16, background: "#0070f3", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}
        >
          追加
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo: { id: number; title: string; completed: boolean }) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 0",
              borderBottom: "1px solid #eee",
            }}
          >
            <form action={toggleTodo} style={{ display: "inline" }}>
              <input type="hidden" name="id" value={todo.id} />
              <button
                type="submit"
                style={{
                  width: 24, height: 24, borderRadius: "50%", cursor: "pointer",
                  border: todo.completed ? "none" : "2px solid #ccc",
                  background: todo.completed ? "#0070f3" : "transparent",
                  color: "#fff", fontSize: 14,
                }}
              >
                {todo.completed ? "✓" : ""}
              </button>
            </form>
            <span style={{
              flex: 1,
              textDecoration: todo.completed ? "line-through" : "none",
              color: todo.completed ? "#999" : "#333",
            }}>
              {todo.title}
            </span>
            <form action={deleteTodo} style={{ display: "inline" }}>
              <input type="hidden" name="id" value={todo.id} />
              <button
                type="submit"
                style={{ background: "none", border: "none", color: "#ff4444", cursor: "pointer", fontSize: 18 }}
              >
                x
              </button>
            </form>
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p style={{ textAlign: "center", color: "#999", marginTop: 40 }}>
          タスクがありません。上のフォームから追加してみましょう！
        </p>
      )}

      <p style={{ marginTop: 40, fontSize: 12, color: "#aaa" }}>
        構成: Next.js 15 / TypeScript / PostgreSQL / Docker
      </p>
    </div>
  );
}
