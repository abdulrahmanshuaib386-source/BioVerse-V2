import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Dna,
  FlaskConical,
  Microscope,
  Search,
  Sparkles,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import StatCard from "../components/StatCard";
import CourseCard from "../components/CourseCard";
import { courses } from "../data/courses";
import { disciplines } from "../data/disciplines";

const quickActions = [
  {
    title: "Explore disciplines",
    description: "Discover the different branches of Life Sciences.",
    icon: Microscope,
    path: "/disciplines",
  },
  {
    title: "Browse courses",
    description: "Find structured courses for your learning level.",
    icon: BookOpen,
    path: "/courses",
  },
  {
    title: "Virtual laboratory",
    description: "Explore guided practical activities.",
    icon: FlaskConical,
    path: "/laboratory",
  },
  {
    title: "Research & discovery",
    description: "Develop your scientific and research skills.",
    icon: Search,
    path: "/research",
  },
];

export default function Dashboard() {
  const { user } = useAuth();

  const fullName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "Scientist";

  const featuredCourses = courses.slice(0, 3);
  const featuredDisciplines = disciplines.slice(0, 6);

  return (
    <div className="page-content" style={styles.page}>
      <section style={styles.welcome}>
        <div style={styles.welcomeCopy}>
          <span style={styles.eyebrow}>
            <Sparkles size={14} /> YOUR SCIENTIFIC JOURNEY
          </span>

          <h1 style={styles.heading}>
            Welcome back, {fullName}.
          </h1>

          <p style={styles.description}>
            Your universe of knowledge is waiting. Explore a
            discipline, discover a course, or take the next step
            in understanding life.
          </p>

          <Link to="/courses" style={styles.primaryButton}>
            Explore courses <ArrowRight size={17} />
          </Link>
        </div>

        <div style={styles.dnaMark} aria-hidden="true">
          <Dna size={112} strokeWidth={1.1} />
        </div>
      </section>

      <section style={styles.statsGrid}>
        <StatCard
          title="Courses available"
          value={courses.length}
          description="Across the Life Sciences"
          icon="book"
        />

        <StatCard
          title="Disciplines"
          value={disciplines.length}
          description="Fields to explore"
          icon="microscope"
        />

        <StatCard
          title="Lessons completed"
          value="—"
          description="Your progress will appear here"
          icon="graduation"
        />

        <StatCard
          title="Learning points"
          value="—"
          description="Earn points as you learn"
          icon="trophy"
        />
      </section>

      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <div>
            <span style={styles.sectionEyebrow}>
              GET STARTED
            </span>
            <h2 style={styles.sectionTitle}>
              Where would you like to go?
            </h2>
          </div>
        </div>

        <div style={styles.actionGrid}>
          {quickActions.map(
            ({ title, description, icon: Icon, path }) => (
              <Link
                to={path}
                key={title}
                style={styles.actionCard}
              >
                <span style={styles.actionIcon}>
                  <Icon size={22} />
                </span>

                <span style={styles.actionText}>
                  <strong>{title}</strong>
                  <small>{description}</small>
                </span>

                <ArrowRight
                  size={17}
                  style={styles.actionArrow}
                />
              </Link>
            )
          )}
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <div>
            <span style={styles.sectionEyebrow}>
              CONTINUE EXPLORING
            </span>

            <h2 style={styles.sectionTitle}>
              Featured courses
            </h2>

            <p style={styles.sectionDescription}>
              Start with a foundation and build your scientific
              understanding.
            </p>
          </div>

          <Link to="/courses" style={styles.textLink}>
            View all <ArrowRight size={15} />
          </Link>
        </div>

        <div style={styles.courseGrid}>
          {featuredCourses.map((course) => {
            const discipline = disciplines.find(
              (item) => item.id === course.disciplineId
            );

            return (
              <CourseCard
                key={course.id}
                id={course.id}
                title={course.title}
                description={course.description}
                discipline={
                  discipline?.name || "Life Sciences"
                }
                level={course.educationLevel}
                duration={course.duration}
                lessons={course.lessons}
                progress={0}
              />
            );
          })}
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <div>
            <span style={styles.sectionEyebrow}>
              THE WORLD OF LIFE SCIENCES
            </span>

            <h2 style={styles.sectionTitle}>
              Explore scientific disciplines
            </h2>
          </div>

          <Link to="/disciplines" style={styles.textLink}>
            Explore all <ArrowRight size={15} />
          </Link>
        </div>

        <div style={styles.disciplineGrid}>
          {featuredDisciplines.map((discipline) => (
            <article
              key={discipline.id}
              style={styles.disciplineCard}
            >
              <span style={styles.disciplineIcon}>
                <Microscope size={20} />
              </span>

              <div>
                <h3 style={styles.disciplineName}>
                  {discipline.name}
                </h3>

                <p style={styles.disciplineCategory}>
                  {discipline.category}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer style={styles.footer}>
        BIOVERSE · Explore Life. Understand Science.
        Discover Possibilities.
      </footer>
    </div>
  );
}

const styles = {
  page: {
    paddingTop: 30,
    paddingBottom: 48,
  },

  welcome: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 24,
    padding: "34px 38px",
    border: "1px solid #dceee4",
    borderRadius: 20,
    background: "linear-gradient(115deg, #edf8f1, #eaf8f6)",
    overflow: "hidden",
  },

  welcomeCopy: {
    maxWidth: 690,
  },

  eyebrow: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    color: "#16845b",
    fontSize: 11,
    fontWeight: 800,
    letterSpacing: 1.4,
  },

  heading: {
    margin: "17px 0 10px",
    color: "#1e382d",
    fontFamily: "Outfit, sans-serif",
    fontSize: "clamp(27px, 4vw, 42px)",
    lineHeight: 1.15,
  },

  description: {
    maxWidth: 570,
    color: "#697c70",
    fontSize: 14,
    lineHeight: 1.8,
    marginBottom: 22,
  },

  primaryButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: 9,
    padding: "12px 17px",
    borderRadius: 9,
    background: "#16845b",
    color: "#fff",
    textDecoration: "none",
    fontSize: 13,
    fontWeight: 700,
  },

  dnaMark: {
    display: "grid",
    placeItems: "center",
    width: 150,
    height: 150,
    minWidth: 150,
    borderRadius: "50%",
    color: "#16845b",
    background: "rgba(255,255,255,.65)",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: 16,
    margin: "22px 0 42px",
  },

  section: {
    marginTop: 38,
  },

  sectionHeader: {
    display: "flex",
    alignItems: "end",
    justifyContent: "space-between",
    gap: 16,
    marginBottom: 20,
  },

  sectionEyebrow: {
    color: "#16845b",
    fontSize: 10,
    fontWeight: 800,
    letterSpacing: 1.5,
  },

  sectionTitle: {
    marginTop: 7,
    color: "#25332e",
    fontSize: 23,
  },

  sectionDescription: {
    marginTop: 7,
    color: "#78857f",
    fontSize: 13,
    lineHeight: 1.6,
  },

  actionGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: 13,
  },

  actionCard: {
    minHeight: 105,
    display: "flex",
    alignItems: "center",
    gap: 13,
    padding: 17,
    border: "1px solid #e5eee8",
    borderRadius: 13,
    background: "#fff",
    color: "#25332e",
    textDecoration: "none",
  },

  actionIcon: {
    width: 43,
    height: 43,
    minWidth: 43,
    display: "grid",
    placeItems: "center",
    borderRadius: 12,
    color: "#16845b",
    background: "#e8f5ee",
  },

  actionText: {
    display: "grid",
    gap: 5,
    flex: 1,
  },

  actionArrow: {
    color: "#16845b",
    flexShrink: 0,
  },

  courseGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: 16,
  },

  textLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    color: "#16845b",
    textDecoration: "none",
    fontSize: 13,
    fontWeight: 700,
    whiteSpace: "nowrap",
  },

  disciplineGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: 12,
  },

  disciplineCard: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: 15,
    border: "1px solid #e5eee8",
    borderRadius: 12,
    background: "#fff",
  },

  disciplineIcon: {
    width: 40,
    height: 40,
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
    borderRadius: 11,
    color: "#16845b",
    background: "#e8f5ee",
  },

  disciplineName: {
    color: "#25332e",
    fontSize: 14,
  },

  disciplineCategory: {
    marginTop: 4,
    color: "#78857f",
    fontSize: 11,
  },

  footer: {
    marginTop: 45,
    paddingTop: 20,
    borderTop: "1px solid #e8eeea",
    color: "#89958f",
    fontSize: 11,
    textAlign: "center",
  },
};