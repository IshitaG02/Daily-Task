# Day 3 – MongoDB Schema & Indexes

## Project Context
Library Lending System – A system for managing books, borrowing records, book availability, holds, and overdue reminders.

## 1. Database
- Database: `library_lending`
- Database: MongoDB Atlas
- ODM: Mongoose

## 2. Collections and Schemas

### Book Collection
Stores information about books.

Fields:
- `title` – Book title (required)
- `author` – Author name (required)
- `isbn` – Unique ISBN (required)
- `category` – Book category
- `totalCopies` – Total copies available (minimum 1)
- `availableCopies` – Currently available copies (cannot exceed total copies)

### Loan Collection
Stores borrowing records.

Fields:
- `bookId` – References the Book collection
- `memberName` – Borrower's name
- `memberEmail` – Borrower's email
- `loanDate` – Date the book was borrowed
- `dueDate` – Date the book must be returned
- `status` – Borrowed, Returned, or Overdue
- `returnDate` – Actual return date

## 3. Relationship Strategy

The Loan collection uses MongoDB's ObjectId reference to connect each loan to a book.

The `bookId` field references the Book model.

Mongoose `populate()` is used to retrieve the related book details when fetching a loan.

## 4. Indexes

### Index 1
`{ bookId: 1, status: 1 }`

Purpose:
Improves queries that find active loans for a particular book.

### Index 2
`{ status: 1, dueDate: 1 }`

Purpose:
Improves queries that find borrowed or overdue books based on their due dates. This helps with overdue reminders.

## 5. Index Trade-offs

Indexes improve read and search performance because MongoDB can locate matching documents more efficiently.

However:
- Indexes require additional storage.
- Insert and update operations can become slower because indexes must also be maintained.

Therefore, indexes should be created for frequently used queries rather than every field.

## 6. Validation

Mongoose schema validation checks:
- Required book title and author.
- Unique ISBN.
- Minimum total copies.
- Available copies cannot exceed total copies.
- Required member information.
- Due date must be later than loan date.
- Loan status must match the allowed enum values.

Invalid book data was tested and correctly rejected.

## 7. Testing Evidence

Screenshots are available in the `evidence` folder:
- Books collection
- Loans collection
- MongoDB indexes
- Schema validation and relationship test output

## 8. Holds

A future improvement is to add a hold queue so members can reserve books when all copies are borrowed. The queue can track member details and reservation dates.

## 9. Running the Project

Install dependencies:

```bash
npm install
```

Configure the MongoDB connection string in `.env`:

```env
MONGO_URI=your_mongodb_connection_string
```

Initialize the database and indexes:

```bash
node server.js
```

Run schema and relationship tests:

```bash
node test.js
```