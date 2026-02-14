"use client";

import apiClient from "@/app/lib/api";
import { Category, Course, PaginatedResponse } from "@/app/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { CourseCard } from "./CourseCard";

export function CourseBrowser() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");

  // Mock data for development
  const mockCourses: Course[] = [
    {
      id: "1",
      title: "Introduction to Anatomy",
      description: "Learn the basics of human anatomy",
      category: { id: "1", name: "Anatomy" },
      instructor: {
        id: "inst1",
        email: "doctor@example.com",
        firstName: "Dr.",
        lastName: "Smith",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      price: 99,
      level: "beginner",
      duration: 20,
      studentsEnrolled: 245,
      rating: 4.8,
      reviews: 32,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "2",
      title: "Advanced Pharmacology",
      description: "Master drug interactions and prescriptions",
      category: { id: "2", name: "Pharmacology" },
      instructor: {
        id: "inst2",
        email: "pharma@example.com",
        firstName: "Dr.",
        lastName: "Johnson",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      price: 149,
      level: "advanced",
      duration: 30,
      studentsEnrolled: 156,
      rating: 4.9,
      reviews: 45,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "3",
      title: "Clinical Diagnosis Techniques",
      description: "Perfect your diagnostic skills",
      category: { id: "3", name: "Clinical" },
      instructor: {
        id: "inst3",
        email: "clinical@example.com",
        firstName: "Dr.",
        lastName: "Williams",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      price: 129,
      level: "intermediate",
      duration: 25,
      studentsEnrolled: 312,
      rating: 4.7,
      reviews: 58,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "4",
      title: "Surgical Procedures Essentials",
      description: "Essential surgical procedures guide",
      category: { id: "3", name: "Clinical" },
      instructor: {
        id: "inst4",
        email: "surgeon@example.com",
        firstName: "Dr.",
        lastName: "Brown",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      price: 199,
      level: "advanced",
      duration: 40,
      studentsEnrolled: 189,
      rating: 4.9,
      reviews: 72,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "5",
      title: "Patient Communication",
      description: "Improve your patient interaction skills",
      category: { id: "4", name: "Soft Skills" },
      instructor: {
        id: "inst5",
        email: "comm@example.com",
        firstName: "Dr.",
        lastName: "Miller",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      price: 79,
      level: "beginner",
      duration: 15,
      studentsEnrolled: 423,
      rating: 4.6,
      reviews: 89,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "6",
      title: "Medical Ethics",
      description: "Understanding medical ethics and regulations",
      category: { id: "5", name: "Ethics" },
      instructor: {
        id: "inst6",
        email: "ethics@example.com",
        firstName: "Dr.",
        lastName: "Davis",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      price: 59,
      level: "beginner",
      duration: 10,
      studentsEnrolled: 567,
      rating: 4.8,
      reviews: 102,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setIsLoading(true);
        // Try to fetch from API, fallback to mock data
        try {
          const response =
            await apiClient.get<PaginatedResponse<Course>>("/courses");
          setCourses(response.data.data);
        } catch {
          // Use mock data if API fails
          setCourses(mockCourses);
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
        setCourses(mockCourses);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || course.category.id === selectedCategory;
    const matchesLevel =
      selectedLevel === "all" || course.level === selectedLevel;

    return matchesSearch && matchesCategory && matchesLevel;
  });

  const uniqueCategories = Array.from(
    new Map(courses.map((c) => [c.category.id, c.category])).values(),
  );

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-8 md:p-12">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Expand Your Medical Knowledge
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
          Learn from industry experts and advance your career with our
          comprehensive medical courses.
        </p>

        {/* Search Box */}
        <div className="relative max-w-xl">
          <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 py-6 text-base bg-white"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {uniqueCategories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedLevel} onValueChange={setSelectedLevel}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Filter by level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            <SelectItem value="beginner">Beginner</SelectItem>
            <SelectItem value="intermediate">Intermediate</SelectItem>
            <SelectItem value="advanced">Advanced</SelectItem>
          </SelectContent>
        </Select>

        {(searchQuery || selectedCategory || selectedLevel) && (
          <Button
            variant="outline"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
              setSelectedLevel("all");
            }}
          >
            Clear Filters
          </Button>
        )}
      </div>

      {/* Courses Grid */}
      <div>
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        ) : filteredCourses.length > 0 ? (
          <>
            <p className="text-sm text-muted-foreground mb-4">
              Showing {filteredCourses.length} course
              {filteredCourses.length !== 1 ? "s" : ""}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No courses found matching your criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
