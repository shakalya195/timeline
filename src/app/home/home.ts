import { Component, Inject } from '@angular/core';
import { DatePipe, DOCUMENT, JsonPipe, NgClass } from '@angular/common';
import moment from 'moment';
@Component({
  selector: 'app-home',
  imports: [JsonPipe, DatePipe, NgClass],
  templateUrl: './home.html',
  styleUrl: './home.css',
  standalone: true,
})
export class Home {
  bars: any[] = [];
  months: any[] = [];
  days: any[] = [];
  posts: any[] = [];
  center: any = 2000;
  pos: any;
  px: any;
  start = 2000;
  end = 2020;
  scale = 20;
  timelineEl: any;
  selectedPost: any = {};

  constructor(@Inject(DOCUMENT) private document: Document) {}
  ngOnInit() {
    this.timelineEl = this.document.getElementById('timeline');
    console.log(this.document, this.timelineEl);
    this.render();
  }

  render() {
    console.log('rendering...', this.timelineEl);
    this.bars = [];
    this.months = [];
    this.days = [];
    this.posts = [];
    // this.end = this.start + 20;
    this.center = moment(this.start + '-01-01');
    this.pos = this.center.clone();
    console.log('start', this.center, this.pos);

    for (let i = this.start; i < this.end; i++) {
      let pos = this.pos;
      console.log(this.center.format('YYYY-MM-DD'), pos.format('YYYY-MM-DD'));
      let diff = pos.diff(this.center);
      let diffpx = (diff / 1000000000) * this.scale;
      let anchorName = pos.format('Y');
      console.log('YEAR', diffpx, '==>', anchorName);
      let bar = { anchorName: anchorName, top: diffpx };
      this.bars.push(bar);
      if (this.scale > 9) {
        let pos = this.pos.clone();
        for (let i = 0; i < 12; i++) {
          let monthPos = pos.month(i);
          let diff = monthPos.diff(this.center);
          let diffpx = (diff / 1000000000) * this.scale;
          let anchorName = monthPos.format('MMM');
          console.log('MONTH', diffpx, '==>', anchorName);
          let bar = { anchorName: anchorName, top: diffpx };
          this.months.push(bar);

          if (this.scale > 99) {
            let firstDayOfMonth = monthPos.clone().startOf('month');
            const daysInCurrentMonth = firstDayOfMonth.daysInMonth();
            for (let i = 0; i < daysInCurrentMonth; i++) {
              const currentDate = moment(firstDayOfMonth).add(i, 'days');
              currentDate.add(1, 'day');
              let diff = currentDate.diff(this.center);
              let diffpx = (diff / 1000000000) * this.scale;
              let anchorName = currentDate.format('DD');
              let bar = { anchorName: anchorName, top: diffpx };
              this.days.push(bar);
            }
            // for (let i = 0; i < 12; i++) {
            //   let dayPos = monthPos.day(i);
            //   let diff = dayPos.diff(this.center);
            //   let diffpx = (diff / 1000000000) * this.scale;
            //   let anchorName = dayPos.format('DD');
            //   console.log('MONTH', diffpx, '==>', anchorName);
            //   let bar = { anchorName: anchorName, top: diffpx };
            //   this.days.push(bar);
            // }
          }
        }
      }
      this.pos = this.pos.add(1, 'year');
    }
    this.getPosts();
  }

  getPosts() {
    let center = this.center;
    // for (let i = this.start; i < this.end; i++) {
    let pos = moment('2000-02-06');
    let diff = pos.diff(this.center);
    let diffpx = (diff / 1000000000) * this.scale;
    let anchorName = pos.year();
    let post = { anchorName: '', top: diffpx, date: pos };
    this.posts.push(post);

    let pos1 = moment('2000-03-06');
    let diff1 = pos1.diff(this.center);
    let diffpx1 = (diff1 / 1000000000) * this.scale;
    let anchorName1 = pos1.year();
    let post1 = { anchorName1: '', top: diffpx1, date: pos1 };
    this.posts.push(post1);
    // }
  }

  pre() {
    if (this.scale > 99) {
      this.start = this.start - 1;
    } else {
      this.start = this.start - 5;
    }
    this.render();
  }
  next() {
    if (this.scale > 99) {
      this.end = this.end + 1;
    } else {
      this.end = this.end + 5;
    }
    this.render();
  }
  zoomIn() {
    this.scale = this.scale * 5;
    if (this.scale > 99) {
      this.end = this.start + 1;
    }
    this.render();
  }
  zoomOut() {
    this.scale = this.scale / 5;
    this.render();
  }
  selectPost(post: any) {
    this.selectedPost = post;
  }
}
