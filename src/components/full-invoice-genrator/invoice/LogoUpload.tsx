type Props = {
  logoUrl: string;
  onUpload: (e: any) => void;
};

export default function LogoUpload({ logoUrl, onUpload }: Props) {
  return (
    <div className="file-upload-wrapper">
      <label>Business Logo</label>
      <div
        className={`file-upload-box ${logoUrl ? "has-file" : ""}`}
        style={logoUrl ? { backgroundImage: `url(${logoUrl})` } : {}}
        onClick={() => document.getElementById("logo-upload")?.click()}
      >
        <input
          id="logo-upload"
          type="file"
          accept="image/*"
          onChange={onUpload}
        />
        {!logoUrl && (
          <>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <span className="file-upload-text">Upload Logo</span>
          </>
        )}
        {logoUrl && <span className="file-upload-text">Change Logo</span>}
      </div>
    </div>
  );
}
