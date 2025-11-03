import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule } from '@angular/material/dialog';
import { RoleService } from 'src/services/roles.service';
import { ToastrService } from 'ngx-toastr';
import { UsersService } from 'src/services/users.service';

@Component({
  selector: 'app-add-users',
  templateUrl: './add-users.component.html',
  styleUrls: ['./add-users.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDialogModule
  ]
})
export class AddUsersComponent implements OnInit {
  userForm!: FormGroup;
  roles!: any[];
  users: any[] = [];
  isAdminRole!: boolean;

  constructor(
    private fb: FormBuilder,
    private roleService: RoleService,
    private userService: UsersService,
    private dialogRef: MatDialogRef<AddUsersComponent>,
    private toastr: ToastrService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
    this.initUserForm();
    this.loadRoles();
    this.loadUsers();
  }

  initUserForm(): void {
    this.userForm = this.fb.group({
      id: [this.data?.id || this.generateRandomId()],
      username: [this.data?.username || '', Validators.required],
      email: [this.data?.email || '', [Validators.required, Validators.email]],
      role: [this.data?.role || '', Validators.required],
      password: [this.data?.password || '', Validators.required],
    });
  }
  private generateRandomId(): number {
    return Math.floor(Math.random() * 1000000);
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe(data => {
      this.users = data;
    });
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.toastr.warning('Please fill all required fields.', 'Warning');
      return;
    }
    const newUser = this.userForm.value;
    const existingUser = this.users.find(
      u => u.username.toLowerCase() === newUser.username.toLowerCase() && u.id !== newUser.id
    );
    if (existingUser) {
      this.toastr.error('Username already exists. Please choose another.', 'Error');
      return;
    }
    this.toastr.success('User created successfully.', 'Success');
    this.dialogRef.close(newUser);
  }

  close(): void {
    this.dialogRef.close();
  }
  loadRoles(): void {
    this.roleService.getRoles().subscribe(data => {
      this.roles = data;
      if (this.data?.role) {
        this.userForm.patchValue({ role: this.data.role });
      }
      if (this.data?.role.toLowerCase() === 'admin') {
         this.userForm.get('role')?.disable();
      }
    });
  }
}
