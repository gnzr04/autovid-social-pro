export default function Home() {
  return (
    <div style={{ minHeight: "100vh", padding: 40 }}>
      <h1 style={{ fontSize: 32 }}>🚀 AutoVid Social Pro</h1>
      <p>AI otomatis bikin video & upload ke semua media sosial</p>

      <div style={{ marginTop: 30 }}>
        <select style={box()}>
          <option>Campuran (AI Optimized)</option>
          <option>Fakta Mengejutkan</option>
          <option>Motivasi</option>
          <option>Edukasi Dewasa</option>
        </select>

        <textarea
          placeholder="Masukkan topik atau kosongkan untuk auto AI"
          style={{ ...box(), height: 100 }}
        />

        <select style={box()}>
          <option>Auto Viral AI</option>
          <option>Dark Facts</option>
          <option>Cinematic</option>
          <option>Story + Twist</option>
        </select>

       export default function Home() {
  return (
    <div style={{ padding: 40 }}>
      <h1>AutoVid Social Pro</h1>

      <button
        onClick={() => alert("Generate video diklik")}
        style={{ marginRight: 10 }}
      >
        Generate Video
      </button>

      <button
        onClick={() => alert("Upload diklik")}
      >
        Upload
      </button>
    </div>
  );
}


      </div>
    </div>
  );
}

function box() {
  return {
    width: "100%",
    padding: 12,
    marginBottom: 12,
    borderRadius: 8
  };
}

function btn() {
  return {
    width: "100%",
    padding: 14,
    marginTop: 10,
    borderRadius: 10,
    background: "#16a34a",
    color: "white",
    fontWeight: "bold",
    border: "none"
  };
}


