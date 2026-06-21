import { useState, useRef } from "react"

const ProductPage = () => {
    const [form, setForm] = useState({
        item_name: '',
        item_image: '',
        item_price: 0,
        item_description: '',
        item_category: '',
        item_subCategory: '',
        item_discount: 0,
        item_thumbnails: [],
        item_size: [],
        item_stockSize: 0
    })

    const [mainPreview, setMainPreview] = useState('')
    const [thumbPreviews, setThumbPreviews] = useState([])
    const [urlInput, setUrlInput] = useState('')
    const [charCount, setCharCount] = useState(0)

    const mainFileRef = useRef()
    const thumbFileRef = useRef()
    const [dragging, setDragging] = useState(false)

    const finalPrice = form.item_price * (1 - Math.max(0, Math.min(100, form.item_discount)) / 100)

    const stockStatus = () => {
        const s = Number(form.item_stockSize)
        if (s === 0) return { label: 'Out of stock', cls: 'stock-none' }
        if (s <= 10) return { label: 'Low stock', cls: 'stock-low' }
        return { label: 'In stock', cls: 'stock-ok' }
    }

    const missingFields = () => {
        const m = []
        if (!mainPreview) m.push('image')
        if (!form.item_name) m.push('name')
        if (!form.item_price) m.push('price')
        if (!form.item_category) m.push('category')
        return m
    }

    const isReady = missingFields().length === 0

    // Main image handlers
    const handleMainFile = (file) => {
        if (!file || !file.type.startsWith('image/')) return
        const url = URL.createObjectURL(file)
        setMainPreview(url)
        setForm(f => ({ ...f, item_image: file.name }))
    }

    const handleUrlInput = (val) => {
        setUrlInput(val)
        if (/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)/i.test(val)) {
            setMainPreview(val)
            setForm(f => ({ ...f, item_image: val }))
        }
    }

    const handleDrop = (e) => {
        e.preventDefault()
        setDragging(false)
        const file = e.dataTransfer.files[0]
        handleMainFile(file)
    }

    // Thumbnail handlers
    const handleThumbFile = (e) => {
        const file = e.target.files[0]
        if (!file || thumbPreviews.length >= 6) return
        const url = URL.createObjectURL(file)
        setThumbPreviews(p => [...p, url])
        setForm(f => ({ ...f, item_thumbnails: [...f.item_thumbnails, file.name] }))
        e.target.value = ''
    }

    const removeThumb = (i) => {
        setThumbPreviews(p => p.filter((_, idx) => idx !== i))
        setForm(f => ({ ...f, item_thumbnails: f.item_thumbnails.filter((_, idx) => idx !== i) }))
    }

    // Size toggle
    const toggleSize = (size) => {
        setForm(f => ({
            ...f,
            item_size: f.item_size.includes(size)
                ? f.item_size.filter(s => s !== size)
                : [...f.item_size, size]
        }))
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(f => ({ ...f, [name]: value }))
        if (name === 'item_description') setCharCount(value.length)
    }

    const handleReset = () => {
        setForm({ item_name: '', item_image: '', item_price: 0, item_description: '', item_category: '', item_subCategory: '', item_discount: 0, item_thumbnails: [], item_size: [], item_stockSize: 0 })
        setMainPreview('')
        setThumbPreviews([])
        setUrlInput('')
        setCharCount(0)
    }

    const handleSave = () => {
        if (!isReady) return
        console.log('Product saved:', form)
        alert('Product saved!')
    }

    const stock = stockStatus()
    const missing = missingFields()

    return (
        <>
            <style>{`
                .pp-shell { display: grid; grid-template-columns: 1fr 1.6fr; min-height: 600px; border: 0.5px solid rgba(0,0,0,0.18); border-radius: 16px; overflow: hidden; background: #fff; font-family: system-ui, sans-serif; }
                .pp-left { background: #f7f7f5; border-right: 0.5px solid rgba(0,0,0,0.12); padding: 28px 24px; display: flex; flex-direction: column; gap: 20px; }
                .pp-right { padding: 28px 28px 24px; display: flex; flex-direction: column; gap: 0; }
                .pp-panel-title { font-size: 11px; font-weight: 500; letter-spacing: .08em; color: #999; text-transform: uppercase; margin-bottom: 8px; }
                .pp-drop { position: relative; background: #f0efec; border: 1.5px dashed rgba(0,0,0,0.15); border-radius: 10px; aspect-ratio: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; cursor: pointer; transition: border-color .2s, background .2s; overflow: hidden; }
                .pp-drop:hover, .pp-drop.dragging { border-color: #555; background: #ebebeb; }
                .pp-drop.has-img { border-style: solid; border-color: rgba(0,0,0,0.12); }
                .pp-drop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: 9px; }
                .pp-drop-overlay { position: absolute; inset: 0; background: rgba(0,0,0,.42); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; opacity: 0; transition: opacity .2s; border-radius: 9px; }
                .pp-drop:hover .pp-drop-overlay { opacity: 1; }
                .pp-drop-icon { width: 36px; height: 36px; background: #fff; border: 0.5px solid rgba(0,0,0,0.12); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 18px; color: #777; }
                .pp-drop-hint { font-size: 12px; color: #999; text-align: center; line-height: 1.5; }
                .pp-thumbs { display: flex; gap: 8px; flex-wrap: wrap; }
                .pp-thumb { position: relative; width: 58px; height: 58px; border-radius: 8px; overflow: hidden; border: 0.5px solid rgba(0,0,0,0.12); flex-shrink: 0; }
                .pp-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
                .pp-thumb-rm { position: absolute; top: 2px; right: 2px; width: 18px; height: 18px; background: rgba(0,0,0,.65); border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #fff; font-size: 11px; opacity: 0; transition: opacity .2s; border: none; }
                .pp-thumb:hover .pp-thumb-rm { opacity: 1; }
                .pp-thumb-add { width: 58px; height: 58px; border-radius: 8px; border: 0.5px dashed rgba(0,0,0,0.15); background: #f0efec; cursor: pointer; display: flex; align-items: center; justify-content: center; color: #aaa; font-size: 22px; transition: all .2s; flex-shrink: 0; }
                .pp-thumb-add:hover { border-color: #555; color: #555; }
                .pp-section { margin-bottom: 22px; }
                .pp-section:last-child { margin-bottom: 0; }
                .pp-section-label { font-size: 11px; font-weight: 500; letter-spacing: .08em; color: #aaa; text-transform: uppercase; margin-bottom: 12px; display: flex; align-items: center; gap: 8px; }
                .pp-section-label::after { content: ''; flex: 1; height: 0.5px; background: rgba(0,0,0,0.1); }
                .pp-field { margin-bottom: 14px; }
                .pp-field:last-child { margin-bottom: 0; }
                .pp-field label { display: block; font-size: 12px; color: #666; margin-bottom: 5px; font-weight: 500; }
                .pp-field input[type=text], .pp-field input[type=number], .pp-field textarea, .pp-field select { width: 100%; padding: 9px 12px; border: 0.5px solid rgba(0,0,0,0.15); border-radius: 8px; font-size: 14px; color: #1a1a1a; background: #fff; font-family: inherit; transition: border-color .15s, box-shadow .15s; outline: none; appearance: none; }
                .pp-field input:focus, .pp-field textarea:focus, .pp-field select:focus { border-color: #555; box-shadow: 0 0 0 3px rgba(0,0,0,0.06); }
                .pp-field textarea { resize: vertical; min-height: 80px; line-height: 1.5; }
                .pp-field select { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 10px center; padding-right: 32px; }
                .pp-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
                .pp-price-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; align-items: end; }
                .pp-computed { background: #f7f7f5; border: 0.5px solid rgba(0,0,0,0.1); border-radius: 8px; padding: 9px 12px; }
                .pp-computed .lbl { font-size: 10px; color: #aaa; margin-bottom: 2px; }
                .pp-computed .val { font-size: 14px; font-weight: 500; color: #1a1a1a; }
                .pp-sizes { display: flex; gap: 8px; flex-wrap: wrap; }
                .pp-size-chip label { display: block; padding: 6px 14px; border: 0.5px solid rgba(0,0,0,0.15); border-radius: 6px; font-size: 13px; font-weight: 500; cursor: pointer; color: #666; background: #fff; transition: all .15s; user-select: none; }
                .pp-size-chip label.active { background: #1a1a1a; color: #fff; border-color: #1a1a1a; }
                .pp-size-chip label:hover:not(.active) { border-color: #555; color: #1a1a1a; }
                .pp-char-count { font-size: 11px; color: #aaa; margin-top: 4px; }
                .pp-stock-badge { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 20px; font-size: 11px; font-weight: 500; margin-top: 6px; }
                .stock-ok { background: #eaf3de; color: #3b6d11; }
                .stock-low { background: #faeeda; color: #854f0b; }
                .stock-none { background: #fcebeb; color: #a32d2d; }
                .pp-bottom { border-top: 0.5px solid rgba(0,0,0,0.1); margin-top: auto; padding-top: 20px; display: flex; align-items: center; justify-content: space-between; }
                .pp-status { font-size: 12px; color: #aaa; }
                .pp-status.ready { color: #3b6d11; }
                .pp-btn-group { display: flex; gap: 10px; }
                .pp-btn { padding: 9px 20px; border-radius: 8px; font-size: 13px; font-weight: 500; cursor: pointer; font-family: inherit; transition: all .15s; border: 0.5px solid rgba(0,0,0,0.15); }
                .pp-btn-ghost { background: transparent; color: #666; }
                .pp-btn-ghost:hover { background: #f0efec; }
                .pp-btn-primary { background: #1a1a1a; color: #fff; border-color: #1a1a1a; }
                .pp-btn-primary:hover { background: #333; }
                .pp-btn-primary:active { transform: scale(.98); }
                .pp-url-input { width: 100%; padding: 8px 10px; border: 0.5px solid rgba(0,0,0,0.12); border-radius: 8px; font-size: 13px; font-family: inherit; outline: none; background: #fff; }
                .pp-url-input:focus { border-color: #555; box-shadow: 0 0 0 3px rgba(0,0,0,0.06); }
                .pp-hint { font-size: 11px; color: #aaa; margin-top: 6px; }
            `}</style>

            <div style={{ padding: '8px 0', maxWidth: 900 }}>
                <div className="pp-shell">
                    {/* LEFT PANEL */}
                    <div className="pp-left">
                        {/* Main image */}
                        <div>
                            <div className="pp-panel-title">Main image</div>
                            <div
                                className={`pp-drop${mainPreview ? ' has-img' : ''}${dragging ? ' dragging' : ''}`}
                                onClick={() => mainFileRef.current.click()}
                                onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
                                onDragLeave={() => setDragging(false)}
                                onDrop={handleDrop}
                            >
                                {!mainPreview && (
                                    <>
                                        <div className="pp-drop-icon">↑</div>
                                        <div className="pp-drop-hint">Click to upload<br />or drag & drop</div>
                                    </>
                                )}
                                {mainPreview && <img src={mainPreview} alt="Main product" />}
                                {mainPreview && (
                                    <div className="pp-drop-overlay">
                                        <span style={{ fontSize: 22, color: '#fff' }}>↺</span>
                                        <span style={{ color: '#fff', fontSize: 13, fontWeight: 500 }}>Replace image</span>
                                    </div>
                                )}
                            </div>
                            <input
                                ref={mainFileRef}
                                type="file"
                                accept="image/*"
                                style={{ display: 'none' }}
                                onChange={(e) => handleMainFile(e.target.files[0])}
                            />
                        </div>

                        {/* Thumbnails */}
                        <div>
                            <div className="pp-panel-title">Thumbnails</div>
                            <div className="pp-thumbs">
                                {thumbPreviews.map((src, i) => (
                                    <div key={i} className="pp-thumb">
                                        <img src={src} alt={`Thumbnail ${i + 1}`} />
                                        <button className="pp-thumb-rm" onClick={() => removeThumb(i)}>✕</button>
                                    </div>
                                ))}
                                {thumbPreviews.length < 6 && (
                                    <div className="pp-thumb-add" onClick={() => thumbFileRef.current.click()}>+</div>
                                )}
                            </div>
                            <input
                                ref={thumbFileRef}
                                type="file"
                                accept="image/*"
                                style={{ display: 'none' }}
                                onChange={handleThumbFile}
                            />
                            <p className="pp-hint">Up to 6 thumbnails</p>
                        </div>

                        {/* URL fallback */}
                        <div>
                            <div className="pp-panel-title">Or paste image URL</div>
                            <input
                                type="text"
                                className="pp-url-input"
                                placeholder="https://..."
                                value={urlInput}
                                onChange={(e) => handleUrlInput(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* RIGHT PANEL */}
                    <div className="pp-right">
                        {/* Product info */}
                        <div className="pp-section">
                            <div className="pp-section-label">Product info</div>
                            <div className="pp-field">
                                <label>Product name</label>
                                <input type="text" name="item_name" value={form.item_name} onChange={handleChange} placeholder="e.g. Classic Slim Fit Polo" />
                            </div>
                            <div className="pp-field">
                                <label>Description</label>
                                <textarea name="item_description" value={form.item_description} onChange={handleChange} placeholder="Describe the product — material, fit, highlights…" maxLength={500} />
                                <div className="pp-char-count">{charCount} / 500</div>
                            </div>
                        </div>

                        {/* Pricing */}
                        <div className="pp-section">
                            <div className="pp-section-label">Pricing</div>
                            <div className="pp-price-row">
                                <div className="pp-field" style={{ margin: 0 }}>
                                    <label>Price (KSh)</label>
                                    <input type="number" name="item_price" value={form.item_price || ''} onChange={handleChange} placeholder="0" min="0" step="1" />
                                </div>
                                <div className="pp-field" style={{ margin: 0 }}>
                                    <label>Discount (%)</label>
                                    <input type="number" name="item_discount" value={form.item_discount || ''} onChange={handleChange} placeholder="0" min="0" max="100" step="1" />
                                </div>
                            </div>
                            <div className="pp-computed" style={{ marginTop: 10 }}>
                                <div className="lbl">Final price</div>
                                <div className="val">KSh {finalPrice.toFixed(2)}</div>
                            </div>
                        </div>

                        {/* Category */}
                        <div className="pp-section">
                            <div className="pp-section-label">Category</div>
                            <div className="pp-row2">
                                <div className="pp-field" style={{ margin: 0 }}>
                                    <label>Category</label>
                                    <select name="item_category" value={form.item_category} onChange={handleChange}>
                                        <option value="">Select…</option>
                                        <option value="clothing">Clothing</option>
                                        <option value="electronics">Electronics</option>
                                        <option value="accessories">Accessories</option>
                                    </select>
                                </div>
                                <div className="pp-field" style={{ margin: 0 }}>
                                    <label>Sub-category</label>
                                    <select name="item_subCategory" value={form.item_subCategory} onChange={handleChange}>
                                        <option value="">Select…</option>
                                        <option value="men">Men</option>
                                        <option value="women">Women</option>
                                        <option value="kids">Kids</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Sizes & Stock */}
                        <div className="pp-section">
                            <div className="pp-section-label">Sizes & stock</div>
                            <div className="pp-field" style={{ marginBottom: 12 }}>
                                <label>Available sizes</label>
                                <div className="pp-sizes">
                                    {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                                        <div key={size} className="pp-size-chip">
                                            <label
                                                className={form.item_size.includes(size.toLowerCase()) ? 'active' : ''}
                                                onClick={() => toggleSize(size.toLowerCase())}
                                            >
                                                {size}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="pp-field" style={{ margin: 0 }}>
                                <label>Stock quantity</label>
                                <input type="number" name="item_stockSize" value={form.item_stockSize || ''} onChange={handleChange} placeholder="0" min="0" step="1" />
                                {form.item_stockSize !== 0 || form.item_stockSize === 0 ? (
                                    <span className={`pp-stock-badge ${stock.cls}`}>{stock.label}</span>
                                ) : null}
                            </div>
                        </div>

                        {/* Bottom bar */}
                        <div className="pp-bottom">
                            <div className={`pp-status${isReady ? ' ready' : ''}`}>
                                {isReady
                                    ? '✓ Ready to save'
                                    : missing.length ? `Missing: ${missing.join(', ')}` : 'Fill in the details above'}
                            </div>
                            <div className="pp-btn-group">
                                <button className="pp-btn pp-btn-ghost" onClick={handleReset}>Discard</button>
                                <button className="pp-btn pp-btn-primary" onClick={handleSave} disabled={!isReady}>
                                    Save product
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductPage