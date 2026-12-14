import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import { READING_UNITS } from '../../data/platformCurriculum';
import { playTabSwitch } from '../../utils/feedbackEffects';

interface ReadingUnitsDropdownProps {
  currentUnitId: string;
  onSelectUnit: (unitId: string, defaultSubTab: string) => void;
}

export const ReadingUnitsDropdown: React.FC<ReadingUnitsDropdownProps> = ({
  currentUnitId,
  onSelectUnit,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <div className="topic-switcher-container" ref={dropdownRef}>
      <button
        type="button"
        id="reading-units-selector-btn"
        className={`topic-switcher-btn ${dropdownOpen ? 'is-open' : ''}`}
        onClick={() => setDropdownOpen((prev) => !prev)}
        aria-expanded={dropdownOpen}
        aria-haspopup="menu"
        aria-label="قائمة الأقسام الرئيسية"
      >
        <span className="topic-switcher-text">الأقسام الرئيسية</span>
        <ChevronDown
          className={`topic-switcher-chevron ${dropdownOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {dropdownOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={{
              closed: {
                opacity: 0,
                y: -12,
                scale: 0.93,
                transition: {
                  duration: 0.14,
                  ease: [0.4, 0, 1, 1],
                },
              },
              open: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: {
                  type: 'spring',
                  stiffness: 430,
                  damping: 28,
                  mass: 0.78,
                  staggerChildren: 0.018,
                  delayChildren: 0.02,
                },
              },
            }}
            className="topic-dropdown-wrapper reading-units-dropdown-wrapper"
            role="menu"
            aria-label="فهرس الأقسام الرئيسية للتدريب القرائي"
          >
            <span className="topic-dropdown-caret" aria-hidden="true" />

            <div className="topic-dropdown-menu">
              <span className="topic-dropdown-top-rim" aria-hidden="true" />

              <div className="topic-dropdown-list reading-units-dropdown-list">
                {READING_UNITS.map((unit) => {
                  const isSelected = unit.id === currentUnitId;
                  return (
                    <motion.button
                      key={unit.id}
                      type="button"
                      role="menuitem"
                      variants={{
                        closed: {
                          opacity: 0,
                          y: -5,
                          transition: { duration: 0.08 },
                        },
                        open: {
                          opacity: 1,
                          y: 0,
                          transition: {
                            duration: 0.18,
                            ease: [0.16, 1, 0.3, 1],
                          },
                        },
                      }}
                      onMouseMove={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                        e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
                      }}
                      className={`topic-dropdown-item reading-unit-dropdown-item ${isSelected ? 'is-active' : ''}`}
                      onClick={() => {
                        onSelectUnit(unit.id, unit.defaultSubTab);
                        setDropdownOpen(false);
                        playTabSwitch();
                      }}
                    >
                      <div className="topic-dropdown-item-inner">
                        <div className="reading-unit-item-main">
                          <span className="reading-unit-item-symbol" aria-hidden="true">
                            {unit.symbol}
                          </span>
                          <div className="reading-unit-item-copy">
                            <span className="topic-dropdown-title truncate">{unit.shortTitle}</span>
                            <span className="reading-unit-item-order">{unit.unitOrder}</span>
                          </div>
                        </div>
                        {isSelected && (
                          <span className="topic-dropdown-check" aria-label="الوحدة الحالية">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ReadingUnitsDropdown;
