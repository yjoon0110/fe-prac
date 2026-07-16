


document.addEventListener("DOMContentLoaded", () => {

    // ============================================
    // CONSTANTS - Values that never change
    // ============================================
    // Using constants instead of magic strings makes code more maintainable
    const FILTERS = {
        ALL: 'all',
        ACTIVE: 'active',
        COMPLETED: 'completed'
    };

    const STORAGE_KEY = 'todos';
    const DELETE_ANIMATION_DURATION = 300;
    const ERROR_MESSAGE_DURATION = 2000;

    // ============================================
    // STATE VARIABLES - Data that changes
    // ============================================
    let todos = [];
    let currentFilter = FILTERS.ALL;

    // ============================================
    // DOM SELECTORS - Get all elements once
    // ============================================
    // Caching DOM elements improves performance
    const todoForm = document.getElementById("todoForm");
    const todoInput = document.getElementById("todoInput");
    const todoList = document.getElementById("todoList");
    const dueDateInput = document.getElementById("dueDateInput");
    const clearCompletedBtn = document.getElementById('clearCompleted');
    const activeCountElement = document.getElementById('activeCount');
    const filterButtons = document.querySelectorAll('.filter-button');

    // ============================================
    // UTILITY FUNCTIONS - Helper functions
    // ============================================

    /**
     * Updates all UI elements after data changes
     * DRY Principle: Instead of calling 4 functions everywhere,
     * we call this one function
     */
    function updateUI() {
        displayTodos();
        updateCount();
        toggleClearCompleted();
        saveTodos();
    }

    /**
     * Finds a todo by its ID
     * @param {number} todoId - The ID of the todo to find
     * @returns {number} The index of the todo, or -1 if not found
     */
    function findTodoIndex(todoId) {
        return todos.findIndex(t => t.id === todoId);
    }

    /**
     * Gets filtered todos based on current filter
     * @returns {Array} Filtered array of todos
     */
    function getFilteredTodos() {
        switch (currentFilter) {
            case FILTERS.ACTIVE:
                return todos.filter(todo => !todo.completed);
            case FILTERS.COMPLETED:
                return todos.filter(todo => todo.completed);
            default:
                return todos;
        }
    }

    // ============================================
    // DATA FUNCTIONS - Work with todos array
    // ============================================

    /**
     * Saves todos to localStorage
     */
    function saveTodos() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }

    /**
     * Loads todos from localStorage
     */
    function loadTodos() {
        const savedTodos = localStorage.getItem(STORAGE_KEY);
        if (savedTodos) {
            try {
                todos = JSON.parse(savedTodos);
                updateUI();
            } catch (error) {
                console.error('Error loading todos:', error);
                todos = [];
            }
        }
    }

    /**
     * Adds a new todo to the array
     * @param {string} text - The todo text
     * @param {string|null} dueDate - Optional due date
     */
    function addTodo(text, dueDate = null) {
        const newTodo = {
            id: Date.now(),
            text: text,
            completed: false,
            dueDate: dueDate || null
        };
        todos.push(newTodo);
        updateUI();
    }

    /**
     * Deletes a todo by ID
     * @param {number} todoId - The ID of the todo to delete
     */
    function deleteTodo(todoId) {
        todos = todos.filter(t => t.id !== todoId);
        updateUI();
    }

    /**
     * Toggles the completed status of a todo
     * @param {number} todoId - The ID of the todo to toggle
     */
    function toggleTodoComplete(todoId) {
        const todoIndex = findTodoIndex(todoId);
        if (todoIndex !== -1) {
            todos[todoIndex].completed = !todos[todoIndex].completed;
            updateUI();
        }
    }

    /**
     * Updates the text of a todo
     * @param {number} todoId - The ID of the todo to update
     * @param {string} newText - The new text for the todo
     */
    function updateTodoText(todoId, newText) {
        const todoIndex = findTodoIndex(todoId);
        if (todoIndex !== -1) {
            todos[todoIndex].text = newText;
            updateUI();
        }
    }

    /**
     * Removes all completed todos
     */
    function clearCompletedTodos() {
        todos = todos.filter(todo => !todo.completed);
        updateUI();
    }

    // ============================================
    // UI FUNCTIONS - Update the display
    // ============================================

    /**
     * Updates the active todo count display
     */
    function updateCount() {
        const activeCount = todos.filter(todo => !todo.completed).length;
        if (activeCountElement) {
            activeCountElement.textContent = activeCount;
        }
    }

    /**
     * Shows or hides the clear completed button
     */
    function toggleClearCompleted() {
        const hasCompleted = todos.some(todo => todo.completed);
        if (clearCompletedBtn) {
            clearCompletedBtn.style.display = hasCompleted ? 'block' : 'none';
        }
    }

    /**
     * Shows error message on input field
     */
    function showInputError(element, message) {
        element.placeholder = message || 'Please enter a valid todo';
        element.classList.add('error');
        setTimeout(() => {
            element.classList.remove('error');
            element.placeholder = 'Add a new todo';
        }, ERROR_MESSAGE_DURATION);
    }

    /**
     * Creates a todo list item element
     * @param {Object} todo - The todo object
     * @returns {HTMLElement} The created list item element
     */
    function createTodoElement(todo) {
        const li = document.createElement("li");
        li.setAttribute('data-id', todo.id);

        // Create checkbox
        const checkbox = createCheckbox(todo);
        
        // Create text span
        const span = createTextSpan(todo);
        
        // Create edit button
        const editButton = createEditButton(todo, span);

        // Create delete button
        const deleteButton = createDeleteButton(todo, li);

        // Apply completed styling
        if (todo.completed) {
            li.classList.add('completed');
            span.style.textDecoration = 'line-through';
            span.style.opacity = '0.5';
        }

        // Assemble the element
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editButton);
        li.appendChild(deleteButton);

        return li;
    }

    /**
     * Creates a checkbox element for a todo
     */
    function createCheckbox(todo) {
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = todo.completed;
        checkbox.addEventListener('change', () => {
            toggleTodoComplete(todo.id);
        });
        return checkbox;
    }

    /**
     * Creates a text span element for a todo
     */
    function createTextSpan(todo) {
        const span = document.createElement('span');
        span.textContent = todo.text;
        span.className = 'todo-text';
        span.addEventListener('click', () => {

            if (todo.completed) {
                return; // Exit early if completed
            }

            console.log(span);
            console.log(this);
            const li = span.parentElement;
            const editButton = li.querySelector('.edit-button');

            if (editButton && !todo.completed) {
                handleEditTodo(todo, span, editButton);
            }
        });
        return span;
    }

    /**
     * Creates an edit button for a todo
     */
    function createEditButton(todo, span) {
        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.className = 'edit-button';
        
        editButton.addEventListener('click', () => {
            handleEditTodo(todo, span, editButton);
        });
        return editButton;
    }

    /**
     * Creates a delete button for a todo
     */
    function createDeleteButton(todo, li) {
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'x';
        deleteButton.className = 'delete-button';
        deleteButton.addEventListener('click', () => {
            handleDeleteTodo(todo.id, li);
        });
        return deleteButton;
    }

    /**
     * Displays all todos in the list
     */
    function displayTodos() {
        todoList.innerHTML = '';
        const filteredTodos = getFilteredTodos();
        
        filteredTodos.forEach(todo => {
            const todoElement = createTodoElement(todo);
            todoList.appendChild(todoElement);
        });
    }

    // ============================================
    // EVENT HANDLERS - Handle user actions
    // ============================================

    /**
     * Handles form submission to add a new todo
     */
    function handleAddTodo(event) {
        event.preventDefault();
        
        const todoText = todoInput.value.trim();
        const dueDate = dueDateInput ? dueDateInput.value : null;

        if (todoText === '') {
            showInputError(todoInput, 'Please enter a valid todo');
            return;
        }

        addTodo(todoText, dueDate);
        todoInput.value = '';
        if (dueDateInput) {
            dueDateInput.value = '';
        }
    }

    /**
     * Handles deleting a todo with animation
     */
    function handleDeleteTodo(todoId, liElement) {
        liElement.classList.add('deleting');
        setTimeout(() => {
            deleteTodo(todoId);
        }, DELETE_ANIMATION_DURATION);
    }

    /**
     * Handles editing a todo
     */
    function handleEditTodo(todo, spanElement, editButton) {
        const currentText = todo.text;
        const deleteButton = spanElement.parentElement.querySelector('.delete-button');

        // Create input field
        const input = document.createElement('input');
        input.type = 'text';
        input.value = currentText;
        input.className = 'edit-input';

        // Replace span with input
        spanElement.replaceWith(input);
        input.focus();
        input.select();

        // Hide buttons
        editButton.style.display = 'none';
        if (deleteButton) {
            deleteButton.style.display = 'none';
        }

        // Save edit function
        const saveEdit = () => {
            const newText = input.value.trim();
            if (newText === '') {
                showInputError(input, 'Please enter a valid todo');
                input.focus();
                return;
            }
            updateTodoText(todo.id, newText);
        };

        // Cancel edit function
        const cancelEdit = () => {
            displayTodos();
        };

        // Handle Enter key
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                saveEdit();
            } else if (e.key === 'Escape') {
                cancelEdit();
            }
        });

        // Handle blur (click outside)
        input.addEventListener('blur', saveEdit);
    }

    /**
     * Handles filter button clicks
     */
    function handleFilterChange(filterValue) {
        currentFilter = filterValue;
        
        // Update active state on buttons
        filterButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filterValue);
        });
        
        displayTodos();
    }

    /**
     * Handles clearing all completed todos
     */
    function handleClearCompleted() {
        if (confirm('Are you sure you want to clear all completed todos?')) {
            clearCompletedTodos();
        }
    }

    // ============================================
    // EVENT LISTENERS - Attach events to elements
    // ============================================

    // Form submission
    todoForm.addEventListener("submit", handleAddTodo);

    // Clear completed button
    clearCompletedBtn.addEventListener('click', handleClearCompleted);

    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            handleFilterChange(button.dataset.filter);
        });
    });

    // ============================================
    // INITIALIZATION - Load data and setup
    // ============================================
    loadTodos();

});
