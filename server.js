import express from 'express';

const port = process.env.PORT || 5001;
const app = express();

//this is the middleware we discussed in class.
app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    console.log(`${req.method} request made at ${req.url}--Body: ${JSON.stringify(req.body)}`) //this will log the HTTP method and the URL of each incoming request to the console. This is useful for debugging and monitoring your server.
    next(); //this is important, it tells the server to move on to the next middleware or route handler. If you forget this, your server will hang and not respond to requests.
})

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({error: 'Internal Server Error :('});
});

//404s

app.use((req, res) => {
    res.status(404).json({error: 'Route not found :('});
});

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

let employeesList = [];

app.get('/api/employees', (req, res) => {
    res.json(employeesList);
});

app.post('/api/employees', (req, res) => {
    const {employee_id, name, email,} = req.body;
    const id = employee_id? String(employee_id) : employee_id;
    const newEmployee = {employee_id: id, name, email};
    employeesList.push(newEmployee);
    res.status(201).json(newEmployee);
});

app.put('/api/employees/:employee_id', (req, res) => {
    const {employee_id} = req.params;
    const {name, email} = req.body;
    const targetID = String(employee_id);
    const updatedEmployee = {employee_id: targetID, name, email};

    employeesList = employeesList.map(employee => 
        String(employee.employee_id) === targetID ? updatedEmployee : employee
    );

    res.json(updatedEmployee);
});

app.delete('/api/employees/:employee_id', (req, res) => {
    const {employee_id} = req.params;
    const targetID = String(employee_id);
    const originalLength = employeesList.length;
    employeesList = employeesList.filter(employee => String(employee.employee_id) !== targetID);
    if (employeesList.length === originalLength) {
        return res.status(404).json({error: 'Employee not found'});
    }
    res.status(204).send();
});

app.post('/submit', (req, res) => {
    res.send('Form Submitted:)');
});

app.put('/update', (req, res) => {
    res.send('Update Successful!');
});

app.delete('/delete', (req, res) => {
    res.send('Delete Successful!');
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

export default app;
