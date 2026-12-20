'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const threads = [
  ['Plum', '#4a1c40'],
  ['Magenta', '#c2185b'],
  ['Leaf', '#3f6b4d'],
  ['Sky', '#3f5f7a'],
  ['Gold', '#96701c'],
];
const fabrics = [
  ['Ivory', '#f7efe4'],
  ['Blush', '#f8e4e6'],
  ['Sage', '#e6ecdd'],
  ['Night', '#2b2440'],
];

export function NamePreview() {
  const [name, setName] = useState('');
  const [color, setColor] = useState(threads[0][1]);
  const [fabric, setFabric] = useState(fabrics[0][1]);
  const value = name.trim() || 'Your name';
  const rtl = /[\u0590-\u08ff]/.test(value);
  const length = [...value].length;
  const ink = fabric === '#2b2440' && color === threads[0][1] ? '#f4e3ff' : color;
  return (
    <div className="preview">
      <div className="preview-stage">
        <div className="preview-hoop">
          <div className="preview-fabric" style={{ background: fabric }}>
            <span
              key={value + color}
              className={'preview-name' + (rtl ? ' rtl' : '')}
              dir="auto"
              style={{ color: ink, fontSize: `${Math.max(7, Math.min(19, 150 / Math.max(length, 6)))}cqw` }}
            >
              {value}
            </span>
          </div>
          <Image className="preview-sprig left" src="/art/sprig.svg" alt="" width={240} height={240} />
          <Image className="preview-sprig right" src="/art/sprig.svg" alt="" width={240} height={240} />
        </div>
      </div>
      <div className="preview-controls">
        <label>
          Type a name
          <input
            maxLength={30}
            value={name}
            dir="auto"
            placeholder="Ayesha, زینب, مريم"
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <fieldset>
          <legend>Thread</legend>
          {threads.map(([n, c]) => (
            <button
              type="button"
              key={c}
              className="swatch"
              style={{ background: c }}
              aria-label={n}
              aria-pressed={color === c}
              onClick={() => setColor(c)}
            />
          ))}
        </fieldset>
        <fieldset>
          <legend>Fabric</legend>
          {fabrics.map(([n, c]) => (
            <button
              type="button"
              key={c}
              className="swatch"
              style={{ background: c }}
              aria-label={n}
              aria-pressed={fabric === c}
              onClick={() => setFabric(c)}
            />
          ))}
        </fieldset>
        <Link
          className="button"
          href={'/custom-order' + (name.trim() ? '?stitch=' + encodeURIComponent(name.trim()) : '')}
        >
          Order this name
        </Link>
        <small>Visual preview only. Your final design is agreed with the maker.</small>
      </div>
    </div>
  );
}
