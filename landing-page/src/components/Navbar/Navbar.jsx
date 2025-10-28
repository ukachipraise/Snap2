import React, { useState } from "react";
import logo from "../../assets/logo.svg";
import todoIcon from "../../assets/icon-todo.svg";
import calendarIcon from "../../assets/icon-calendar.svg";
import remindersIcon from "../../assets/icon-reminders.svg";
import planningIcon from "../../assets/icon-planning.svg";
import { FiMenu, FiX, FiChevronDown, FiChevronUp } from "react-icons/fi";
import Dropdown from "./Dropdown";
import Button from "../Button";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);

  const features = [
    { label: "Todo List", icon: todoIcon },
    { label: "Calendar", icon: calendarIcon },
    { label: "Reminders", icon: remindersIcon },
    { label: "Planning", icon: planningIcon },
  ];

  const company = [
    { label: "History" },
    { label: "Our Team" },
    { label: "Blog" },
  ];

  return (
    <nav className="w-full flex items-center justify-between px-6 py-4 bg-white relative">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <img src={logo} alt="Logo" className="h-6" />
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-10 text-gray-600 font-medium relative">
        {/* Features */}
        <div className="relative">
          <button
            className="flex items-center gap-2 hover:text-black"
            onClick={() => {
              setFeaturesOpen(!featuresOpen);
              setCompanyOpen(false);
            }}
          >
            Features {featuresOpen ? <FiChevronUp /> : <FiChevronDown />}
          </button>
          <Dropdown items={features} open={featuresOpen} />
        </div>

        {/* Company */}
        <div className="relative">
          <button
            className="flex items-center gap-2 hover:text-black"
            onClick={() => {
              setCompanyOpen(!companyOpen);
              setFeaturesOpen(false);
            }}
          >
            Company {companyOpen ? <FiChevronUp /> : <FiChevronDown />}
          </button>
          <Dropdown items={company} open={companyOpen} />
        </div>

        <button className="hover:text-black">Careers</button>
        <button className="hover:text-black">About</button>
      </div>

      {/* Desktop Buttons */}
      <div className="hidden md:flex items-center gap-6">
        <Button label="Login" variant="ghost" />
        <Button label="Register" variant="outline" />
      </div>

      {/* Mobile Menu Toggle */}
      <div className="md:hidden">
        {menuOpen ? (
          <FiX
            className="text-2xl cursor-pointer"
            onClick={() => setMenuOpen(false)}/>
        ) : (
          <FiMenu
            className="text-2xl cursor-pointer"
            onClick={() => setMenuOpen(true)}/>
        )}
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg p-6 transition-transform duration-300 ease-in-out md:hidden z-50 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end">
          <FiX
            className="text-2xl mb-6 cursor-pointer"
            onClick={() => setMenuOpen(false)}
          />
        </div>

        <ul className="flex flex-col gap-4 text-gray-700 font-medium">
          <li>
            <button
              onClick={() => setFeaturesOpen(!featuresOpen)}
              className="flex items-center gap-2"
            >
              Features {featuresOpen ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            {featuresOpen && (
              <ul className="ml-6 mt-2 flex flex-col gap-2 text-gray-500">
                {features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <img src={f.icon} alt="" className="w-4 h-4" />
                    {f.label}
                  </li>
                ))}
              </ul>
            )}
          </li>

          <li>
            <button
              onClick={() => setCompanyOpen(!companyOpen)}
              className="flex items-center gap-2"
            >
              Company {companyOpen ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            {companyOpen && (
              <ul className="ml-6 mt-2 flex flex-col gap-2 text-gray-500">
                {company.map((c, i) => (
                  <li key={i}>{c.label}</li>
                ))}
              </ul>
            )}
          </li>

          <li>Careers</li>
          <li>About</li>
        </ul>

        {/*  Buttons on Mobile */}
        <div className="flex flex-col mt-6 items-center gap-3">
          <Button label="Login" variant="ghost" fullWidth />
          <Button label="Register" variant="outline" fullWidth />
        </div>
      </div>
    </nav>
  );
}
