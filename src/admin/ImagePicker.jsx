import React, { useState, useRef } from 'react';
import ReactDOM from 'react-dom';
import { useCMS } from '../context/CMSContext';
import { Image as ImageIcon, Upload, Trash2, Check, X, Search, Plus, ExternalLink, Loader2 } from 'lucide-react';

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => resolve(event.target.result);
    reader.onerror = () => reject(new Error('Failed to read selected file.'));
    reader.readAsDataURL(file);
  });
}

function compressImageDataUrl(dataUrl, maxDim = 1400, quality = 0.82) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const ratio = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

const ImagePicker = ({ value, onChange, label }) => {
  const { mediaLibrary, addMedia, deleteMedia } = useCMS();
  const [modalOpen, setModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const fileInputRef = useRef(null);
  const modalFileInputRef = useRef(null);

  // Upload image to backend /api/upload (falls back to compressed DataURL if server upload unavailable)
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      alert('File size exceeds 10MB limit. Please choose a smaller image.');
      return;
    }

    setUploading(true);
    setUploadError('');

    try {
      const rawDataUrl = await readFileAsDataURL(file);
      let finalUrl = '';

      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: file.name,
            dataUrl: rawDataUrl
          })
        });

        const result = await res.json().catch(() => null);
        if (res.ok && result?.success && result?.url) {
          finalUrl = result.url;
        } else if (res.status >= 400 && result?.error) {
          throw new Error(result.error);
        }
      } catch (serverErr) {
        // Fallback: compress image cleanly if static hosting without disk storage
        console.warn('[7Hills Upload] Server upload unavailable, compressing locally:', serverErr.message);
        finalUrl = await compressImageDataUrl(rawDataUrl);
      }

      if (!finalUrl) {
        finalUrl = await compressImageDataUrl(rawDataUrl);
      }

      addMedia({ name: file.name, url: finalUrl });
      onChange(finalUrl);
      if (modalOpen) setModalOpen(false);
    } catch (err) {
      const msg = err.message || 'Image upload failed.';
      setUploadError(msg);
      alert(msg);
    } finally {
      setUploading(false);
    }
  };

  // Filter Media Library by search query
  const filteredMedia = mediaLibrary.filter(m =>
    (m.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (m.url || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const safeValue = value || '';

  // Modal JSX rendered outside component hierarchy via createPortal
  const modalContent = modalOpen ? (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(6px)',
      zIndex: 9999999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      fontFamily: 'var(--font-body)'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '850px',
        maxHeight: '85vh',
        background: '#0F172A',
        border: '1px solid #334155',
        borderRadius: '16px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        
        {/* Modal Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid #334155',
          background: '#1E293B',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <ImageIcon size={20} color="var(--accent-gold)" />
            <h3 style={{ margin: 0, color: '#FFF', fontSize: '1.15rem', fontWeight: 800 }}>
              Media Library ({mediaLibrary.length} Images)
            </h3>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <input 
              type="file" 
              ref={modalFileInputRef} 
              onChange={handleFileUpload} 
              accept="image/*" 
              style={{ display: 'none' }} 
            />

            <button
              type="button"
              disabled={uploading}
              onClick={() => modalFileInputRef.current?.click()}
              style={{
                padding: '0.45rem 0.9rem',
                borderRadius: '8px',
                border: 'none',
                background: 'linear-gradient(135deg, var(--accent-gold) 0%, #B8860B 100%)',
                color: '#000',
                fontWeight: 700,
                fontSize: '0.8rem',
                cursor: uploading ? 'wait' : 'pointer',
                opacity: uploading ? 0.7 : 1,
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              {uploading ? <Loader2 size={15} /> : <Plus size={15} />}
              <span>{uploading ? 'Uploading...' : 'Upload New Image'}</span>
            </button>

            <button
              type="button"
              onClick={() => setModalOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                color: '#94A3B8',
                cursor: 'pointer',
                padding: '0.25rem'
              }}
            >
              <X size={22} />
            </button>
          </div>
        </div>

        {/* Search Filter Bar */}
        <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #334155', background: '#1E293B' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748B' }} />
            <input 
              type="text"
              placeholder="Search media library by filename or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.65rem 0.85rem 0.65rem 2.6rem',
                background: '#0F172A',
                border: '1px solid #334155',
                borderRadius: '8px',
                color: '#F8FAFC',
                fontSize: '0.875rem',
                outline: 'none'
              }}
            />
          </div>
          {uploadError && (
            <div style={{ marginTop: '0.6rem', color: '#FCA5A5', fontSize: '0.8rem' }}>
              {uploadError}
            </div>
          )}
        </div>

        {/* Media Gallery Grid Container */}
        <div style={{
          flexGrow: 1,
          overflowY: 'auto',
          padding: '1.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
          gap: '1rem'
        }}>
          {filteredMedia.length === 0 ? (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: '#64748B' }}>
              No images found matching your search. Upload a new image above!
            </div>
          ) : (
            filteredMedia.map((m) => {
              const isSelected = safeValue === m.url;
              return (
                <div
                  key={m.id || m.url}
                  style={{
                    position: 'relative',
                    borderRadius: '10px',
                    border: isSelected ? '2px solid var(--accent-gold)' : '1px solid #334155',
                    background: '#1E293B',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.2s ease',
                    boxShadow: isSelected ? '0 0 12px rgba(212, 175, 55, 0.4)' : 'none'
                  }}
                  onClick={() => {
                    onChange(m.url);
                    setModalOpen(false);
                  }}
                >
                  {/* Image Thumbnail */}
                  <div style={{ height: '110px', background: '#0F172A', overflow: 'hidden', position: 'relative' }}>
                    <img 
                      src={m.url} 
                      alt={m.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                    {isSelected && (
                      <div style={{
                        position: 'absolute',
                        top: '0.4rem',
                        right: '0.4rem',
                        background: 'var(--accent-gold)',
                        color: '#000',
                        borderRadius: '50%',
                        width: '22px',
                        height: '22px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <Check size={14} strokeWidth={3} />
                      </div>
                    )}
                  </div>

                  {/* Image Details Footer */}
                  <div style={{
                    padding: '0.5rem 0.6rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.4rem'
                  }}>
                    <span style={{
                      fontSize: '0.725rem',
                      color: '#CBD5E1',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {m.name || 'Image'}
                    </span>

                    {/* Delete Button from Library */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm(`Delete "${m.name}" from Media Library?`)) {
                          deleteMedia(m.id || m.url);
                          if (safeValue === m.url) onChange('');
                        }
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#F87171',
                        cursor: 'pointer',
                        padding: '0.2rem'
                      }}
                      title="Delete from Media Library"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Modal Footer */}
        <div style={{
          padding: '1rem 1.5rem',
          borderTop: '1px solid #334155',
          background: '#1E293B',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.825rem',
          color: '#94A3B8'
        }}>
          <span>Click any thumbnail image to assign it to the field</span>
          <button
            type="button"
            onClick={() => setModalOpen(false)}
            style={{
              padding: '0.45rem 1rem',
              borderRadius: '6px',
              border: '1px solid #475569',
              background: '#0F172A',
              color: '#FFF',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Close Library
          </button>
        </div>

      </div>
    </div>
  ) : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', width: '100%', minWidth: 0, boxSizing: 'border-box' }}>
      {label && <label className="cms-label">{label}</label>}

      {/* COMPACT IMAGE CONTROL BAR */}
      <div style={{
        background: '#1E293B',
        border: '1px solid #334155',
        borderRadius: '8px',
        padding: '0.65rem 0.85rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.5rem',
        width: '100%',
        boxSizing: 'border-box',
        minWidth: 0,
        overflow: 'hidden'
      }}>
        
        {/* Left: Thumbnail Preview & Current Value */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', overflow: 'hidden', flexGrow: 1, minWidth: 0 }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '6px',
            background: '#0F172A',
            border: '1px solid #475569',
            overflow: 'hidden',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {safeValue ? (
              <img 
                src={safeValue} 
                alt="Preview" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            ) : (
              <ImageIcon size={18} color="#64748B" />
            )}
          </div>

          <div style={{ overflow: 'hidden', flexGrow: 1, minWidth: 0 }}>
            <div style={{
              fontSize: '0.8rem',
              color: '#FFF',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}>
              {safeValue
                ? (safeValue.startsWith('data:') ? 'Uploaded Custom Image' : safeValue.slice(safeValue.lastIndexOf('/') + 1) || 'Custom Image')
                : 'No image selected'}
            </div>
            <div style={{
              fontSize: '0.7rem',
              color: '#94A3B8',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}>
              {safeValue
                ? (safeValue.startsWith('data:') ? 'Stored compressed image' : safeValue)
                : 'Click Browse or Upload to add an image'}
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', flexShrink: 0, flexWrap: 'wrap' }}>
          
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            style={{
              padding: '0.35rem 0.6rem',
              borderRadius: '6px',
              border: 'none',
              background: 'var(--accent-gold)',
              color: '#000',
              fontWeight: 700,
              fontSize: '0.75rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              whiteSpace: 'nowrap'
            }}
            title="Browse Media Library"
          >
            <ImageIcon size={13} />
            <span>Browse</span>
          </button>

          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            accept="image/*" 
            style={{ display: 'none' }} 
          />

          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            style={{
              padding: '0.35rem 0.55rem',
              borderRadius: '6px',
              border: '1px solid #475569',
              background: '#0F172A',
              color: '#CBD5E1',
              fontWeight: 600,
              fontSize: '0.75rem',
              cursor: uploading ? 'wait' : 'pointer',
              opacity: uploading ? 0.7 : 1,
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              whiteSpace: 'nowrap'
            }}
            title="Upload new image from local computer"
          >
            {uploading ? <Loader2 size={13} /> : <Upload size={13} />}
            <span>{uploading ? 'Uploading...' : 'Upload'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowUrlInput(!showUrlInput)}
            style={{
              padding: '0.35rem 0.45rem',
              borderRadius: '6px',
              border: '1px solid #475569',
              background: '#0F172A',
              color: '#94A3B8',
              cursor: 'pointer'
            }}
            title="Type or paste raw URL"
          >
            <ExternalLink size={13} />
          </button>

          {safeValue && (
            <button
              type="button"
              onClick={() => onChange('')}
              style={{
                padding: '0.35rem 0.45rem',
                borderRadius: '6px',
                border: '1px solid #475569',
                background: '#0F172A',
                color: '#F87171',
                cursor: 'pointer'
              }}
              title="Remove current image"
            >
              <Trash2 size={13} />
            </button>
          )}

        </div>

      </div>

      {/* RAW URL EDIT INPUT (Collapsible) */}
      {showUrlInput && (
        <div style={{ marginTop: '0.3rem', width: '100%' }}>
          <input 
            type="text" 
            value={safeValue} 
            onChange={(e) => onChange(e.target.value)} 
            placeholder="Paste image URL string here (e.g. /images/7hills/...)"
            className="cms-input"
            style={{ fontSize: '0.8rem', width: '100%', boxSizing: 'border-box' }}
          />
        </div>
      )}

      {/* RENDER MODAL DIRECTLY ON DOCUMENT.BODY VIA PORTAL TO OVERLAY OVER EVERYTHING */}
      {modalContent && ReactDOM.createPortal(modalContent, document.body)}

    </div>
  );
};

export default ImagePicker;
