import React, { useState } from "react";
import "./FilterSidebar.css";
import * as Slider from "@radix-ui/react-slider";
import * as Switch from "@radix-ui/react-switch";
import { Star } from "lucide-react";

const FilterSidebar = () => {
  const [priceRange, setPriceRange] = useState([20, 100]);
  const [rating, setRating] = useState(0);
  const [gender, setGender] = useState("any");
  const [availableToday, setAvailableToday] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [withEquipment, setWithEquipment] = useState(false);
  return (
    <>
      <aside className="filter">
        <section className="filter-container">
          <header className="filter-header">
            <h3>Filters</h3>
          </header>

          {/* Price Range */}
          <section className="filter-group">
            <label>Price Range ($/hr)</label>

            <Slider.Root
              value={priceRange}
              onValueChange={setPriceRange}
              min={10}
              max={200}
              step={5}
              className="slider-root"
            >
              <Slider.Track className="slider-track">
                <Slider.Range className="slider-range" />
              </Slider.Track>

              <Slider.Thumb className="slider-thumb" />
              <Slider.Thumb className="slider-thumb" />
            </Slider.Root>

            <div className="price-values">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </section>

          {/* Rating */}
          <section className="filter-group">
            <label>Minimum Rating</label>

            <div className="rating-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} onClick={() => setRating(star)}>
                  <Star className={star <= rating ? "star active" : "star"} />
                </button>
              ))}
            </div>
          </section>

          {/* Gender */}
          <section className="filter-group">
            <label>Gender Preference</label>

            <div className="radio-group">
              {["any", "male", "female"].map((option) => (
                <label key={option} className="radio-item">
                  <input
                    type="radio"
                    name="gender"
                    value={option}
                    checked={gender === option}
                    onChange={(e) => setGender(e.target.value)}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </section>

          {/* Toggles */}
          <section className="filter-group">
            <div className="toggle-row">
              <span>Available Today</span>
              <Switch.Root
                checked={availableToday}
                onCheckedChange={setAvailableToday}
                className="switch-root"
              >
                <Switch.Thumb className="switch-thumb" />
              </Switch.Root>
            </div>

            <div className="toggle-row">
              <span>Verified Only</span>
              <Switch.Root
                checked={verifiedOnly}
                onCheckedChange={setVerifiedOnly}
                className="switch-root"
              >
                <Switch.Thumb className="switch-thumb" />
              </Switch.Root>
            </div>

            <div className="toggle-row">
              <span>With Equipment</span>
              <Switch.Root
                checked={withEquipment}
                onCheckedChange={setWithEquipment}
                className="switch-root"
              >
                <Switch.Thumb className="switch-thumb" />
              </Switch.Root>
            </div>
          </section>

          {/* Button */}
          <button className="filter-btn">Apply Filters</button>
        </section>
      </aside>
    </>
  );
};

export { FilterSidebar };
