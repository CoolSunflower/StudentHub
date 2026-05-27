# Software Requirements Specification (SRS)

## Project Title

**StudentHub: Student Management App**

# 1. Introduction

## 1.1 Purpose

The application allows users to view student information, navigate between different screens, and explore student details through a simple and intuitive interface. The application is designed for learning purposes and demonstrates navigation, routing, styling, image handling, and React Native component usage.


## 1.2 Scope

The application will:

* Display a list of students.
* Show detailed information about a selected student.
* Allow users to add a new student (state level persistance).
* Display application information.
* Demonstrate navigation between multiple screens.

The application will not connect to a database.


# 2. Functional Requirements

## FR-1 Home Screen

The application shall provide a Home Screen that acts as the landing page.

### Features

* Local app logo
* Title
* Navigation buttons

### Components Used

* View
* Text
* Image
* Button

### Navigation

User can navigate to:

* Student List
* Add Student
* About


## FR-2 Student List Screen

The application shall display a list of students.

### Features

Show sample students. Each student will have:

* Name
* Course
* Grade
* View Details button

### Components Used

* View
* Text
* Button

### Navigation

Clicking a student opens the Student Detail Screen.


## FR-3 Student Detail Screen

The application shall display complete information about a selected student.

### Features

Display:

* Student ID
* Student Name
* Grade
* Course
* Avatar

### Data Transfer

Data will be passed using Expo Router parameters.

Example:

```tsx
router.push({
  pathname: "/student-detail",
  params: {
    id: "1",
    name: "Student 1",
    grade: "A"
  }
})
```

### Components Used

* View
* Text
* Image
* Button

### Navigation

Back button returns to Student List.


## FR-4 Add Student Screen

The application shall provide a form-like screen for adding a student.

### Features

Fields:

* Student Name
* Grade
* Course
* Gender

### Components Used

* View
* Text
* Button
* TextInput


## FR-5 About Screen

The application shall display information about the application.

### Features

* App Logo
* Application Description
* Developer Name
* Version Number
* Navigation Links

### Components Used

* View
* Text
* Image
* Button
* Link


# 3. Navigation Structure

```text
Home
│
├── Student List
│       │
│       └── Student Detail
│
├── Add Student
│
└── About
```
