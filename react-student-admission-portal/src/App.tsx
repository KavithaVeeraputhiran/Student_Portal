import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useNavigate
} from "react-router-dom";

type RegistrationPayload = {
  studentName: string;
  email: string;
  age: string;
  course: string;
  gender: string;
  skills: string[];
  address: string;
};

type RegistrationRecord = RegistrationPayload & { submittedAt: string };

const courses = [
  "Computer Science",
  "Business Administration",
  "Mechanical Engineering",
  "Data Science",
  "Design & Innovation"
];

const skillOptions = ["JavaScript", "Python", "React", "UI/UX", "Data Analytics"];

const Navbar = () => (
  <header className="border-b bg-white/90 shadow-sm backdrop-blur">
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
      <div>
        <Link to="/" className="text-lg font-semibold text-slate-900">
          College Admission
        </Link>
      </div>
      <div className="flex items-center gap-4 text-sm font-medium text-slate-700">
        {[
          { to: "/", label: "Home" },
          { to: "/register", label: "Registration" },
          { to: "/about", label: "About" },
          { to: "/success", label: "Success" }
        ].map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              isActive
                ? "rounded-full bg-slate-900 px-4 py-2 text-white"
                : "rounded-full px-4 py-2 text-slate-600 hover:text-slate-900"
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  </header>
);

const Home = () => (
  <section className="text-slate-900">
    <h1 className="text-4xl font-semibold">Welcome to the Student Admission Portal</h1>
    <p className="mt-3 max-w-2xl text-lg text-slate-600">
      Launch or manage new registrations, see current applicants, and stay connected with the college.
    </p>
    <div className="mt-8 flex flex-wrap gap-4 text-sm">
      <Link
        to="/register"
        className="rounded-full bg-indigo-600 px-5 py-3 text-white transition hover:bg-indigo-500"
      >
        Start Registration
      </Link>
      <Link to="/about" className="rounded-full border px-5 py-3 text-slate-600 transition">
        Learn About the College
      </Link>
    </div>
  </section>
);

const About = () => (
  <section className="text-slate-900">
    <h1 className="text-4xl font-semibold">About Our College</h1>
    <p className="mt-4 max-w-3xl text-lg text-slate-600">
      Mani Nagar Veerasigamani Institute stands for holistic learning, technological innovation, and vibrant community service.
    </p>
    <div className="mt-6 grid gap-6 md:grid-cols-3">
      <article className="rounded-2xl border bg-white/80 p-6 shadow">
        <h2 className="text-xl font-semibold text-slate-900">Vision</h2>
        <p className="mt-2 text-sm text-slate-600">
          To nurture leaders who dream big, research boldly, and uplift their communities.
        </p>
      </article>
      <article className="rounded-2xl border bg-white/80 p-6 shadow">
        <h2 className="text-xl font-semibold text-slate-900">Location</h2>
        <p className="mt-2 text-sm text-slate-600">Mani Nagar, Veerasigamani — a cultural center with modern labs and studios.</p>
      </article>
      <article className="rounded-2xl border bg-white/80 p-6 shadow">
        <h2 className="text-xl font-semibold text-slate-900">Contact</h2>
        <p className="mt-2 text-sm text-slate-600">Email: admissions@manicollege.edu</p>
        <p className="text-sm text-slate-600">Phone: +91 98765 43210</p>
      </article>
    </div>
  </section>
);

const Success = ({ registrations }: { registrations: RegistrationRecord[] }) => {
  const lastRegistration = registrations[registrations.length - 1];

  return (
    <section className="text-slate-900">
      <div className="rounded-2xl border border-emerald-400/30 bg-white/80 p-8 shadow-lg">
        <h1 className="text-4xl font-semibold text-emerald-600">Registration Successful!</h1>
        <p className="mt-3 text-lg text-slate-600">
          Thank you for applying to the college. Our admissions team will review your details and reach out soon.
        </p>
        {lastRegistration ? (
          <p className="mt-4 text-slate-700">
            <strong>Latest submission:</strong> {lastRegistration.studentName} for {lastRegistration.course}
          </p>
        ) : (
          <p className="mt-4 text-slate-500">No registrations have been submitted yet.</p>
        )}
      </div>
      <div className="mt-6 rounded-2xl border bg-white/80 p-6 shadow">
        <h2 className="text-2xl font-semibold text-slate-900">All Registrations</h2>
        {registrations.length ? (
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {registrations.map((entry) => (
              <li key={entry.submittedAt} className="rounded-xl border bg-slate-50/60 px-4 py-3">
                <p className="font-medium text-slate-800">{entry.studentName}</p>
                <p>
                  {entry.email} · {entry.course} · {entry.gender}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-slate-500">No student has completed the registration yet.</p>
        )}
      </div>
    </section>
  );
};

const RegistrationForm = ({ onRegister }: { onRegister: (payload: RegistrationPayload) => void }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<RegistrationPayload>({
    studentName: "",
    email: "",
    age: "",
    course: "",
    gender: "",
    skills: [],
    address: ""
  });

  const handleInput = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const target = event.target;

    if (target instanceof HTMLInputElement && target.type === "checkbox") {
      const skill = target.value;
      setFormData((prev) => ({
        ...prev,
        skills: target.checked ? [...prev.skills, skill] : prev.skills.filter((item) => item !== skill)
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [target.name]: target.value
    }));
  };

  const isFormValid = useMemo(() => {
    return (
      !!formData.studentName.trim() &&
      !!formData.email.trim() &&
      !!formData.age.trim() &&
      !!formData.course &&
      !!formData.gender &&
      !!formData.address.trim()
    );
  }, [formData]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isFormValid) {
      return;
    }

    onRegister(formData);
    setFormData({ studentName: "", email: "", age: "", course: "", gender: "", skills: [], address: "" });
    navigate("/success");
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-lg">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-slate-900">Student Registration</h1>
        <p className="text-sm text-slate-500">All fields marked with an asterisk (*) are required.</p>
      </div>
      <form onSubmit={handleSubmit} className="mt-8 grid gap-6 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Student Name*
          <input
            type="text"
            name="studentName"
            value={formData.studentName}
            onChange={handleInput}
            required
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Email Address*
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInput}
            required
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Age*
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleInput}
            min={16}
            max={60}
            required
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Course*
          <select
            name="course"
            value={formData.course}
            onChange={handleInput}
            required
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none"
          >
            <option value="">Select Course</option>
            {courses.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>
        </label>
        <fieldset className="col-span-full rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
          <legend className="text-sm font-medium text-slate-700">Gender*</legend>
          <div className="mt-3 flex gap-6 text-sm text-slate-600">
            {[
              { label: "Male", value: "Male" },
              { label: "Female", value: "Female" },
              { label: "Other", value: "Other" }
            ].map((option) => (
              <label key={option.value} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="gender"
                  value={option.value}
                  checked={formData.gender === option.value}
                  onChange={handleInput}
                  required
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="col-span-full rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
          <legend className="text-sm font-medium text-slate-700">Skills (select all that apply)</legend>
          <div className="mt-3 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
            {skillOptions.map((skill) => (
              <label key={skill} className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/90 px-4 py-2">
                <input
                  type="checkbox"
                  name="skills"
                  value={skill}
                  checked={formData.skills.includes(skill)}
                  onChange={handleInput}
                />
                {skill}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="col-span-full flex flex-col gap-2 text-sm font-medium text-slate-700">
          Address*
          <textarea
            name="address"
            value={formData.address}
            onChange={handleInput}
            rows={4}
            required
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </label>
        <button
          type="submit"
          disabled={!isFormValid}
          className="col-span-full rounded-2xl bg-indigo-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-indigo-300"
        >
          Submit Registration
        </button>
      </form>
    </section>
  );
};

export default function App() {
  const STORAGE_KEY = "admission-registrations";
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));
  }, [registrations]);

  const handleRegister = (payload: RegistrationPayload) => {
    setRegistrations((prev) => [
      ...prev,
      {
        ...payload,
        submittedAt: new Date().toISOString()
      }
    ]);
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-slate-100 via-white to-slate-200">
      <Navbar />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-6 py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<RegistrationForm onRegister={handleRegister} />} />
          <Route path="/about" element={<About />} />
          <Route path="/success" element={<Success registrations={registrations} />} />
        </Routes>
      </main>
    </div>
  );
}
