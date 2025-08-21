import React from 'react';
import type { PointStyle } from '../types';

interface SettingsModalProps {
  showSettings: boolean;
  currentStyleType: 'default' | 'highlighted';
  pointStyle: PointStyle;
  onClose: () => void;
  onStyleTypeChange: (type: 'default' | 'highlighted') => void;
  onStyleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({
  showSettings,
  currentStyleType,
  pointStyle,
  onClose,
  onStyleTypeChange,
  onStyleChange,
}) => {
  if (!showSettings) return null;

  return (
    <div className="settings-modal">
      <div className="settings-content">
        <div className="settings-header">
          <h3>点样式设置</h3>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="style-type-selector">
          <button
            className={`style-type-button ${currentStyleType === 'default' ? 'active' : ''}`}
            onClick={() => onStyleTypeChange('default')}
          >
            默认样式
          </button>
          <button
            className={`style-type-button ${currentStyleType === 'highlighted' ? 'active' : ''}`}
            onClick={() => onStyleTypeChange('highlighted')}
          >
            高亮样式
          </button>
        </div>

        <div className="settings-body">
          <div className="form-group">
            <label>点颜色:</label>
            <input
              type="color"
              name="color"
              value={pointStyle[currentStyleType].color}
              onChange={onStyleChange}
            />
          </div>

          <div className="form-group">
            <label>点半径:</label>
            <input
              type="range"
              name="size"
              min="1"
              max="20"
              value={pointStyle[currentStyleType].size}
              onChange={onStyleChange}
            />
            <span>{pointStyle[currentStyleType].size}px</span>
          </div>

          <div className="form-group">
            <label>轮廓颜色:</label>
            <input
              type="color"
              name="outlineColor"
              value={pointStyle[currentStyleType].outlineColor}
              onChange={onStyleChange}
            />
          </div>

          <div className="form-group">
            <label>轮廓宽度:</label>
            <input
              type="range"
              name="outlineWidth"
              min="0"
              max="5"
              value={pointStyle[currentStyleType].outlineWidth}
              onChange={onStyleChange}
            />
            <span>{pointStyle[currentStyleType].outlineWidth}px</span>
          </div>
        </div>

        <div className="settings-footer">
          <button onClick={onClose}>应用设置</button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;