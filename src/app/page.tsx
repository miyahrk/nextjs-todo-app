type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

const initialTodos: Todo[] = [
  { id: 1, title: "Next.js の仕組みを理解する", completed: false },
  { id: 2, title: "TypeScript の型を学ぶ", completed: true },
  { id: 3, title: "Vercel にデプロイしてみる", completed: true },
];

export default function Home() {
  return (
    <div>
      <h1 style={{ borderBottom: "2px solid #333", paddingBottom: 8 }}>
        My First App <span style={{ fontSize: 14, color: "#888" }}>— Next.js + TypeScript</span>
      </h1>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {initialTodos.map((todo) => (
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
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 24,
                height: 24,
                borderRadius: "50%",
                border: todo.completed ? "none" : "2px solid #ccc",
                background: todo.completed ? "#0070f3" : "transparent",
                color: "#fff",
                fontSize: 14,
              }}
            >
              {todo.completed ? "✓" : ""}
            </span>
            <span
              style={{
                flex: 1,
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? "#999" : "#333",
              }}
            >
              {todo.title}
            </span>
          </li>
        ))}
      </ul>

      <p style={{ marginTop: 40, fontSize: 12, color: "#aaa" }}>
        構成: Next.js 15 / TypeScript / Vercel で自動デプロイ
      </p>
    </div>
  );
}
