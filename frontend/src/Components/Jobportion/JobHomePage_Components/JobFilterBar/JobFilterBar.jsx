import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Search,
  MapPin,
  Filter,
  X,
  DollarSign,
  Clock,
  Briefcase,
  Calendar,
  ChevronDown,
} from "lucide-react";
import "./JobFilterBar.css";

const filterSchema = z.object({
  searchQuery: z.string().optional(),
  location: z.string().optional(),
  jobType: z.string().optional(),
  experience: z.string().optional(),
  postedDate: z.string().optional(),
  minSalary: z.number().optional(),
  maxSalary: z.number().optional(),
});

const JobFilterBar = () => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const { register, watch, reset, setValue } = useForm({
    resolver: zodResolver(filterSchema),
    defaultValues: {
      searchQuery: "",
      location: "",
      jobType: "",
      experience: "",
      postedDate: "",
      minSalary: 20000,
      maxSalary: 150000,
    },
  });

  const formValues = watch();
  const activeFiltersCount = Object.values(formValues).filter(
    (val) => val !== "" && val !== 20000 && val !== 150000,
  ).length;

  const resetAll = () => {
    reset();
  };

  return (
    <section className="filter-bar">
      <div className="filter-container">
        {/* Main Search Row */}
        <div className="search-grid">
          <div className="input-wrap">
            <Search className="prefix-icon" size={18} />
            <input
              {...register("searchQuery")}
              placeholder="Job title, skills or employer..."
              className="main-input"
            />
          </div>

          <div className="select-wrap">
            <MapPin className="prefix-icon" size={18} />
            <select {...register("location")}>
              <option value="">All Regions</option>
              <option value="Lahore">Lahore</option>
              <option value="Karachi">Karachi</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Faisalabad">Faisalabad</option>
            </select>
          </div>

          <div className="select-wrap">
            <Briefcase className="prefix-icon" size={18} />
            <select {...register("jobType")}>
              <option value="">Contract Type</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Project Based</option>
              <option value="Shift">Hourly Shift</option>
            </select>
          </div>

          <button
            type="button"
            className={`advanced-toggle ${showAdvanced ? "active" : ""}`}
            onClick={() => setShowAdvanced(!showAdvanced)}
          >
            <Filter size={18} />
            <span>Refine</span>
            <ChevronDown size={14} className={showAdvanced ? "rotate" : ""} />
          </button>
        </div>

        {/* Active Tags */}
        {activeFiltersCount > 0 && (
          <div className="active-tags">
            {formValues.location && (
              <span className="tag">
                {formValues.location}{" "}
                <X size={12} onClick={() => setValue("location", "")} />
              </span>
            )}
            {formValues.jobType && (
              <span className="tag">
                {formValues.jobType}{" "}
                <X size={12} onClick={() => setValue("jobType", "")} />
              </span>
            )}
            {formValues.experience && (
              <span className="tag">
                {formValues.experience}{" "}
                <X size={12} onClick={() => setValue("experience", "")} />
              </span>
            )}
            <button className="clear-all" onClick={resetAll}>
              Reset All Filters
            </button>
          </div>
        )}

        {/* Advanced Filters Panel */}
        <div
          className={`advanced-panel ${showAdvanced ? "visible" : "hidden"}`}
        >
          <div className="panel-grid">
            <div className="filter-group">
              <label>
                <DollarSign size={14} /> Compensation Expectation (PKR)
              </label>
              <div className="range-inputs">
                <input
                  type="number"
                  {...register("minSalary", { valueAsNumber: true })}
                  placeholder="Min"
                />
                <span>to</span>
                <input
                  type="number"
                  {...register("maxSalary", { valueAsNumber: true })}
                  placeholder="Max"
                />
              </div>
            </div>

            <div className="filter-group">
              <label>
                <Briefcase size={14} /> Career Level
              </label>
              <select {...register("experience")}>
                <option value="">Any Experience</option>
                <option value="entry">Artisan / Entry</option>
                <option value="mid">Senior Professional</option>
                <option value="senior">Management / Lead</option>
              </select>
            </div>

            <div className="filter-group">
              <label>
                <Calendar size={14} /> Publish Date
              </label>
              <select {...register("postedDate")}>
                <option value="">Evergreen</option>
                <option value="24h">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
              </select>
            </div>
          </div>
        </div>

        <div className="results-indicator">
          <Clock size={14} />
          <span>
            Showing <strong>1,240</strong> live opportunities in the Elite
            network.
          </span>
        </div>
      </div>
    </section>
  );
};

export { JobFilterBar };
