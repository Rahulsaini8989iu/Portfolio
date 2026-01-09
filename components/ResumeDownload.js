'use client';

export default function ResumeDownload({ children, className = '' }) {
  
  // YOUR GOOGLE DRIVE FILE ID
  const RESUME_FILE_ID = '1mQS6Q0ODz2Q_NiC1CasICvQekSiE5by7';
  
  const handleDownload = () => {
    // Direct download link
    const downloadUrl = `https://drive.google.com/uc?export=download&id=${RESUME_FILE_ID}`;
    
    console.log('Downloading resume from:', downloadUrl);
    
    // Create invisible link and click it
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = 'Rahul_FullStack_Developer_Resume.pdf'; // Custom filename
    link.target = '_blank'; // Open in new tab
    link.rel = 'noopener noreferrer';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Optional: Track download
    setTimeout(() => {
      console.log('Resume download initiated successfully!');
    }, 100);
  };

  return (
    <button 
      onClick={handleDownload}
      className={`${className} cursor-pointer`}
      aria-label="Download Resume"
    >
      {children}
    </button>
  );
}