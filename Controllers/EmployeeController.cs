
using Microsoft.AspNetCore.Mvc;
using EmployeeManagement.Models;
using System.Linq;

namespace EmployeeManagement.Controllers
{
    public class EmployeeController : Controller
    {
        private static List<Employee> employees = new List<Employee>
        {
            new Employee
            {
                Id = 1,
                Name = "Pavan",
                Email = "pavan@gmail.com",
                Department = "IT",
                Salary = 35000,
                JoiningDate = new DateTime(2025, 1, 10)
            },
            new Employee
            {
                Id = 2,
                Name = "Rahul",
                Email = "rahul@gmail.com",
                Department = "HR",
                Salary = 40000,
                JoiningDate = new DateTime(2024, 6, 15)
            }
        };

        public IActionResult Index()
        {
            return View(employees);
        }

        public IActionResult Details(int id)
        {
            var employee = employees.FirstOrDefault(e => e.Id == id);

            if (employee == null)
                return NotFound();

            return View(employee);
        }

        // GET: Employee/Create
        public IActionResult Create()
        {
            return View();
        }

        // POST: Employee/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult Create(Employee employee)
        {
            if (ModelState.IsValid)
            {
                employee.Id = employees.Count > 0
                    ? employees.Max(e => e.Id) + 1
                    : 1;

                employees.Add(employee);

                return RedirectToAction("Index");
            }

            return View(employee);
        }

// GET: Employee/Edit/1
public IActionResult Edit(int id)
{
    var employee = employees.FirstOrDefault(e => e.Id == id);

    if (employee == null)
    {
        return NotFound();
    }

    return View(employee);
}

[HttpPost]
[ValidateAntiForgeryToken]
public IActionResult Edit(int id, Employee updatedEmployee)
{
    if (id != updatedEmployee.Id)
    {
        return BadRequest();
    }

    if (ModelState.IsValid)
    {
        var employee = employees.FirstOrDefault(e => e.Id == id);

        if (employee == null)
        {
            return NotFound();
        }

        employee.Name = updatedEmployee.Name;
        employee.Email = updatedEmployee.Email;
        employee.Department = updatedEmployee.Department;
        employee.Salary = updatedEmployee.Salary;
        employee.JoiningDate = updatedEmployee.JoiningDate;

        return RedirectToAction("Index");
    }

    return View(updatedEmployee);
}


// GET: Employee/Delete/1
public IActionResult Delete(int id)
{
    var employee = employees.FirstOrDefault(e => e.Id == id);

    if (employee == null)
    {
        return NotFound();
    }

    return View(employee);
}

// POST: Employee/Delete/1
[HttpPost, ActionName("Delete")]
[ValidateAntiForgeryToken]
public IActionResult DeleteConfirmed(int id)
{
    var employee = employees.FirstOrDefault(e => e.Id == id);

    if (employee == null)
    {
        return NotFound();
    }

    employees.Remove(employee);

    return RedirectToAction("Index");
}

    }
}
