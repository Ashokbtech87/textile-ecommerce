# Textile E-Commerce - Launch Guide

This guide provides step-by-step instructions to launch the Textile E-Commerce application.

## Prerequisites

Before starting, ensure you have the following installed:

1. **Java 17 or higher** - [Download from Oracle](https://www.oracle.com/java/technologies/downloads/) or use OpenJDK
2. **Node.js 16 or higher** - [Download from Node.js](https://nodejs.org/)
3. **MySQL 8.x** - [Download MySQL](https://dev.mysql.com/downloads/mysql/)
4. **Maven** - [Download Maven](https://maven.apache.org/download.cgi) (or use the wrapper included)

## Step 1: Database Setup

1. **Start MySQL Server**
   - Windows: Open Services and start MySQL service
   - Or use MySQL Workbench/XAMPP

2. **Create Database**
   ```sql
   CREATE DATABASE textile_ecommerce;
   ```

3. **Update Database Credentials**
   
   Open `textile-backend/src/main/resources/application.properties` and update:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/textile_ecommerce?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
   spring.datasource.username=root
   spring.datasource.password=your_mysql_password
   ```

## Step 2: Launch Backend (Spring Boot)

### Option A: Using Command Line

1. Open a terminal/command prompt
2. Navigate to the backend folder:
   ```bash
   cd textile-backend
   ```
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

### Option B: Using IDE (IntelliJ IDEA / Eclipse / VS Code)

1. Open the `textile-backend` folder in your IDE
2. Wait for Maven to download dependencies
3. Run `EcommerceApplication.java` (located in `src/main/java/com/textile/ecommerce/`)

### Verify Backend is Running

- The backend will start on: `http://localhost:8080`
- Test by visiting: `http://localhost:8080/api/products`
- You should see a JSON response (might be empty initially)

## Step 3: Launch Frontend (React)

### Using Command Line

1. Open a **new** terminal/command prompt (keep the backend running)
2. Navigate to the frontend folder:
   ```bash
   cd textile-frontend
   ```
3. Install dependencies (first time only):
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm start
   ```

### Verify Frontend is Running

- The frontend will start on: `http://localhost:3000`
- Your browser should automatically open
- If not, manually visit: `http://localhost:3000`

## Step 4: Access the Application

Once both services are running:

1. **Homepage**: `http://localhost:3000` - Browse products and categories
2. **Products**: `http://localhost:3000/products` - View all products
3. **Login**: `http://localhost:3000/login` - User authentication
4. **Register**: `http://localhost:3000/register` - Create new account
5. **Cart**: `http://localhost:3000/cart` - View shopping cart

## Common Issues & Solutions

### Issue 1: Port Already in Use

**Backend (8080)**:
```bash
# Find process using port 8080
netstat -ano | findstr :8080
# Kill the process
taskkill /PID <PID> /F
```

**Frontend (3000)**:
```bash
# React will automatically ask to use a different port
# Or you can specify:
PORT=3001 npm start
```

### Issue 2: MySQL Connection Failed

- Verify MySQL is running
- Check username/password in `application.properties`
- Ensure database `textile_ecommerce` exists

### Issue 3: CORS Errors

The backend is configured with CORS enabled for `http://localhost:3000`. If you see CORS errors:
- Ensure backend is running on port 8080
- Ensure frontend is running on port 3000

### Issue 4: npm install fails

```bash
# Clear npm cache
npm cache clean --force
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Development Workflow

### Normal Development

1. Start MySQL server
2. Start Backend (Terminal 1):
   ```bash
   cd textile-backend
   mvn spring-boot:run
   ```
3. Start Frontend (Terminal 2):
   ```bash
   cd textile-frontend
   npm start
   ```

### Making Changes

- **Backend Changes**: The Spring Boot application will auto-reload (if using DevTools) or you need to restart
- **Frontend Changes**: React will automatically reload the browser when you save files

## Stopping the Application

1. **Frontend**: Press `Ctrl + C` in the frontend terminal
2. **Backend**: Press `Ctrl + C` in the backend terminal
3. **MySQL**: Stop the MySQL service if desired

## Next Steps

1. **Add Sample Data**: Use MySQL Workbench or create an admin panel to add products and categories
2. **Configure Razorpay**: Add your Razorpay API keys in `application.properties` for payment processing
3. **Build for Production**:
   - Backend: `mvn clean package` (creates JAR in `target/`)
   - Frontend: `npm run build` (creates optimized build in `build/`)

## Need Help?

- Check the browser console (F12) for frontend errors
- Check the backend terminal for server logs
- Review `README.md` for project structure details