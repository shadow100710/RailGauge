import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { ProfileService } from '../../core/services/profile.service';

@Component({
  selector: 'app-profile',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './profile.html',

  styleUrls: ['./profile.css']
})
export class ProfileComponent
implements OnInit {

  profile: any;

  constructor(
    private profileService: ProfileService
  ) {}

  ngOnInit() {

    this.profileService
      .getProfile()
      .subscribe({

        next: (response) => {

          console.log(response);

          this.profile = response;

        },

        error: (error) => {

          console.log(error);

        }

      });

  }

}